import * as toml from 'toml'
import * as tar from 'tar'
import * as path from 'path'
import * as fs from 'fs'
import { moduleTomlSchema, ModuleTomlInput } from '@/lib/validations'

export interface ValidationResult {
  isValid: boolean
  errors: string[]
  warnings: string[]
  manifest?: ModuleTomlInput
  files?: string[]
  entrypoint?: string
  readme?: string
}

export class ModuleValidator {
  static async validateArchive(buffer: Buffer, filename: string): Promise<ValidationResult> {
    const result: ValidationResult = {
      isValid: false,
      errors: [],
      warnings: [],
    }

    try {
      // Check file extension
      const ext = path.extname(filename).toLowerCase()
      if (!['.tar.gz', '.tgz', '.zip'].includes(ext)) {
        result.errors.push('Invalid file format. Only .tar.gz, .tgz, and .zip files are supported.')
        return result
      }

      // Check file size (200MB limit)
      const maxSize = parseInt(process.env.MAX_FILE_SIZE || '209715200') // 200MB
      if (buffer.length > maxSize) {
        result.errors.push(`File too large. Maximum size is ${Math.round(maxSize / 1024 / 1024)}MB.`)
        return result
      }

      // Extract and validate contents
      if (ext === '.zip') {
        return this.validateZipArchive(buffer, result)
      } else {
        return this.validateTarArchive(buffer, result)
      }
    } catch (error) {
      result.errors.push(`Failed to process archive: ${error instanceof Error ? error.message : 'Unknown error'}`)
      return result
    }
  }

  private static async validateTarArchive(buffer: Buffer, result: ValidationResult): Promise<ValidationResult> {
    const files: string[] = []
    let manifestContent: string | null = null
    let readmeContent: string | null = null
    let hasEntrypoint = false

    try {
      // Create a temporary directory
      const tempDir = `/tmp/module-validation-${Date.now()}`
      fs.mkdirSync(tempDir, { recursive: true })

      try {
        // Extract tar file
        await tar.extract({
          buffer,
          cwd: tempDir,
          onentry: (entry) => {
            files.push(entry.path)
            
            // Security check: prevent path traversal
            if (entry.path.includes('..') || entry.path.startsWith('/')) {
              throw new Error('Invalid file path detected (potential path traversal)')
            }
            
            // Limit extraction depth
            if (entry.path.split('/').length > 10) {
              throw new Error('Archive contains files with excessive directory depth')
            }
          },
        })

        // Find and read manifest
        const manifestPath = path.join(tempDir, 'module.toml')
        if (fs.existsSync(manifestPath)) {
          manifestContent = fs.readFileSync(manifestPath, 'utf-8')
        } else {
          result.errors.push('module.toml not found in archive root')
          return result
        }

        // Find README
        const readmeFiles = ['README.md', 'readme.md', 'README.txt', 'readme.txt']
        for (const readmeFile of readmeFiles) {
          const readmePath = path.join(tempDir, readmeFile)
          if (fs.existsSync(readmePath)) {
            readmeContent = fs.readFileSync(readmePath, 'utf-8')
            break
          }
        }

        // Validate manifest
        if (manifestContent) {
          const manifest = this.validateManifest(manifestContent, result)
          if (manifest) {
            result.manifest = manifest
            
            // Check if entrypoint file exists
            const entrypointPath = path.join(tempDir, manifest.entrypoint.file)
            if (fs.existsSync(entrypointPath)) {
              hasEntrypoint = true
              result.entrypoint = manifest.entrypoint.file
            } else {
              result.errors.push(`Entrypoint file '${manifest.entrypoint.file}' not found in archive`)
            }
          }
        }

        // Security validation
        this.performSecurityChecks(tempDir, files, result)

        result.files = files
        result.readme = readmeContent || undefined
        
        if (result.errors.length === 0) {
          result.isValid = true
        }

      } finally {
        // Clean up temp directory
        fs.rmSync(tempDir, { recursive: true, force: true })
      }

    } catch (error) {
      result.errors.push(`Archive extraction failed: ${error instanceof Error ? error.message : 'Unknown error'}`)
    }

    return result
  }

  private static validateZipArchive(buffer: Buffer, result: ValidationResult): ValidationResult {
    // For now, we'll focus on tar.gz support
    result.errors.push('ZIP files are not yet supported. Please use .tar.gz format.')
    return result
  }

  private static validateManifest(content: string, result: ValidationResult): ModuleTomlInput | null {
    try {
      const parsed = toml.parse(content)
      const manifest = moduleTomlSchema.parse(parsed)
      
      // Additional validations
      if (manifest.kind === 'backend' && !manifest.supported_engines?.length) {
        result.warnings.push('Backend modules should specify supported engines')
      }

      if (manifest.kind === 'analyser' && !manifest.supported_engines?.length) {
        result.warnings.push('Analyser modules should specify supported engines for compatibility')
      }

      return manifest
    } catch (error) {
      if (error instanceof Error) {
        result.errors.push(`Invalid module.toml: ${error.message}`)
      } else {
        result.errors.push('Failed to parse module.toml')
      }
      return null
    }
  }

  private static performSecurityChecks(tempDir: string, files: string[], result: ValidationResult): void {
    const suspiciousExtensions = ['.exe', '.bat', '.sh', '.ps1', '.com', '.scr', '.dll', '.so']
    const maxFileCount = 1000
    
    // Check file count
    if (files.length > maxFileCount) {
      result.errors.push(`Too many files in archive (${files.length}). Maximum allowed: ${maxFileCount}`)
      return
    }

    // Check for suspicious files
    const suspiciousFiles = files.filter(file => {
      const ext = path.extname(file).toLowerCase()
      return suspiciousExtensions.includes(ext)
    })

    if (suspiciousFiles.length > 0) {
      result.warnings.push(`Potentially executable files found: ${suspiciousFiles.join(', ')}`)
    }

    // Check individual file sizes
    for (const file of files.slice(0, 100)) { // Check first 100 files to avoid performance issues
      try {
        const filePath = path.join(tempDir, file)
        if (fs.existsSync(filePath)) {
          const stats = fs.statSync(filePath)
          if (stats.size > 50 * 1024 * 1024) { // 50MB per file
            result.warnings.push(`Large file detected: ${file} (${Math.round(stats.size / 1024 / 1024)}MB)`)
          }
        }
      } catch {
        // Ignore errors for individual file checks
      }
    }
  }
}
