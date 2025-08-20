import { NextRequest, NextResponse } from 'next/server'
import { PrismaClient, ModuleKind } from '@prisma/client'
import { requireContributor } from '@/lib/auth'
import { moduleVersionSchema } from '@/lib/validations'
import { StorageService } from '@/lib/storage'
import { ModuleValidator } from '@/lib/module-validator'

const prisma = new PrismaClient()
const storage = StorageService.fromEnv()

export async function GET(
  request: NextRequest,
  { params }: { params: { slug: string } }
) {
  try {
    const module = await prisma.module.findUnique({
      where: { slug: params.slug },
      include: {
        versions: {
          where: { isApproved: true },
          orderBy: { publishedAt: 'desc' },
          include: {
            reviewer: {
              select: {
                id: true,
                displayName: true,
              },
            },
          },
        },
      },
    })

    if (!module) {
      return NextResponse.json(
        { error: 'Module not found' },
        { status: 404 }
      )
    }

    return NextResponse.json(module.versions)
  } catch (error) {
    console.error('Error fetching module versions:', error)
    return NextResponse.json(
      { error: 'Failed to fetch module versions' },
      { status: 500 }
    )
  }
}

export async function POST(
  request: NextRequest,
  { params }: { params: { slug: string } }
) {
  try {
    // Require contributor role
    const user = await requireContributor(request)

    // Find the module
    const module = await prisma.module.findUnique({
      where: { slug: params.slug },
    })

    if (!module) {
      return NextResponse.json(
        { error: 'Module not found' },
        { status: 404 }
      )
    }

    // Check if user owns the module or is admin/maintainer
    if (module.ownerId !== user.id && user.role !== 'ADMIN' && user.role !== 'MAINTAINER') {
      return NextResponse.json(
        { error: 'You do not have permission to add versions to this module' },
        { status: 403 }
      )
    }

    // Parse multipart form data
    const formData = await request.formData()
    const file = formData.get('file') as File
    const versionData = JSON.parse(formData.get('versionData') as string)

    if (!file) {
      return NextResponse.json(
        { error: 'No file provided' },
        { status: 400 }
      )
    }

    // Validate version data
    const version = moduleVersionSchema.parse(versionData)

    // Check if version already exists
    const existingVersion = await prisma.moduleVersion.findUnique({
      where: {
        moduleId_version: {
          moduleId: module.id,
          version: version.version,
        },
      },
    })

    if (existingVersion) {
      return NextResponse.json(
        { error: 'Version already exists' },
        { status: 409 }
      )
    }

    // Convert file to buffer
    const buffer = Buffer.from(await file.arrayBuffer())

    // Validate the module archive
    const validation = await ModuleValidator.validateArchive(buffer, file.name)

    if (!validation.isValid) {
      return NextResponse.json(
        { error: 'Module validation failed', details: validation.errors },
        { status: 400 }
      )
    }

    // Upload file to storage
    const uploadResult = await storage.uploadFile(
      buffer,
      `${module.slug}-${version.version}.tar.gz`,
      'application/gzip'
    )

    // Update module with README if provided
    let updateData: any = {}
    if (validation.readme && !module.readmeMd) {
      updateData.readmeMd = validation.readme
    }

    // Update module metadata from manifest
    if (validation.manifest) {
      updateData = {
        ...updateData,
        license: validation.manifest.license || module.license,
        language: validation.manifest.language || module.language,
        supportedEngines: validation.manifest.supported_engines || module.supportedEngines,
        minQcVersion: validation.manifest.min_qc_version || module.minQcVersion,
      }

      // Update short description if not set
      if (!module.shortDesc && validation.manifest.meta?.description) {
        updateData.shortDesc = validation.manifest.meta.description
      }
    }

    // Create the version
    const moduleVersion = await prisma.moduleVersion.create({
      data: {
        moduleId: module.id,
        version: version.version,
        changelogMd: version.changelogMd,
        fileUrl: uploadResult.url,
        fileSize: uploadResult.size,
        sha256: uploadResult.sha256,
        isApproved: false, // Requires approval
      },
    })

    // Update module if needed
    if (Object.keys(updateData).length > 0) {
      await prisma.module.update({
        where: { id: module.id },
        data: updateData,
      })
    }

    // Create file records if we have file list
    if (validation.files) {
      const fileRecords = validation.files.map(filePath => ({
        moduleVersionId: moduleVersion.id,
        path: filePath,
        size: 0, // We could get actual sizes from the archive
        isEntrypoint: filePath === validation.entrypoint,
      }))

      await prisma.moduleFile.createMany({
        data: fileRecords,
      })
    }

    return NextResponse.json({
      version: moduleVersion,
      validation: {
        warnings: validation.warnings,
        files: validation.files?.length || 0,
      },
    }, { status: 201 })

  } catch (error) {
    console.error('Error creating module version:', error)
    
    if (error instanceof Error && error.message.includes('Authentication')) {
      return NextResponse.json(
        { error: error.message },
        { status: 401 }
      )
    }

    return NextResponse.json(
      { error: 'Failed to create module version' },
      { status: 500 }
    )
  }
}
