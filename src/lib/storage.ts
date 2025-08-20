import AWS from 'aws-sdk'
import crypto from 'crypto'
import path from 'path'

export interface StorageConfig {
  endpoint: string
  accessKeyId: string
  secretAccessKey: string
  bucketName: string
  region: string
  forcePathStyle?: boolean
}

export class StorageService {
  private s3: AWS.S3
  private bucketName: string

  constructor(config: StorageConfig) {
    this.s3 = new AWS.S3({
      endpoint: config.endpoint,
      accessKeyId: config.accessKeyId,
      secretAccessKey: config.secretAccessKey,
      region: config.region,
      s3ForcePathStyle: config.forcePathStyle || false,
    })
    this.bucketName = config.bucketName
  }

  static fromEnv(): StorageService {
    return new StorageService({
      endpoint: process.env.S3_ENDPOINT || 'http://localhost:9000',
      accessKeyId: process.env.S3_ACCESS_KEY || 'minioadmin',
      secretAccessKey: process.env.S3_SECRET_KEY || 'minioadmin',
      bucketName: process.env.S3_BUCKET_NAME || 'qc-modules',
      region: process.env.S3_REGION || 'us-east-1',
      forcePathStyle: process.env.S3_FORCE_PATH_STYLE === 'true',
    })
  }

  async uploadFile(
    buffer: Buffer,
    originalName: string,
    contentType?: string
  ): Promise<{ url: string; key: string; size: number; sha256: string }> {
    // Generate unique key
    const timestamp = Date.now()
    const hash = crypto.createHash('sha256').update(buffer).digest('hex').slice(0, 8)
    const ext = path.extname(originalName)
    const key = `modules/${timestamp}-${hash}${ext}`

    // Calculate SHA256
    const sha256 = crypto.createHash('sha256').update(buffer).digest('hex')

    // Upload to S3
    await this.s3.upload({
      Bucket: this.bucketName,
      Key: key,
      Body: buffer,
      ContentType: contentType || 'application/octet-stream',
      Metadata: {
        originalName,
        sha256,
      },
    }).promise()

    const url = `${process.env.S3_ENDPOINT}/${this.bucketName}/${key}`

    return {
      url,
      key,
      size: buffer.length,
      sha256,
    }
  }

  async deleteFile(key: string): Promise<void> {
    await this.s3.deleteObject({
      Bucket: this.bucketName,
      Key: key,
    }).promise()
  }

  async getSignedDownloadUrl(key: string, expiresIn: number = 3600): Promise<string> {
    return this.s3.getSignedUrl('getObject', {
      Bucket: this.bucketName,
      Key: key,
      Expires: expiresIn,
    })
  }

  async ensureBucketExists(): Promise<void> {
    try {
      await this.s3.headBucket({ Bucket: this.bucketName }).promise()
    } catch (error: any) {
      if (error.statusCode === 404) {
        await this.s3.createBucket({ Bucket: this.bucketName }).promise()
        console.log(`Created bucket: ${this.bucketName}`)
      } else {
        throw error
      }
    }
  }
}
