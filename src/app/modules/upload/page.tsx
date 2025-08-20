'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { PageBackground } from '@/components/common/PageBackground'
import { useDropzone } from 'react-dropzone'
import { Upload, FileText, CheckCircle, AlertCircle, Loader2, X } from 'lucide-react'

interface ModuleToml {
  name: string
  kind: 'backend' | 'analyser'
  version: string
  license: string
  language?: string
  supported_engines?: string[]
  min_qc_version?: string
  entrypoint: {
    file: string
    class?: string
    function?: string
  }
  meta?: {
    author?: string
    homepage?: string
    description?: string
  }
}

interface ValidationResult {
  isValid: boolean
  errors: string[]
  warnings: string[]
  manifest?: ModuleToml
  files?: string[]
  readme?: string
}

export default function UploadPage() {
  const [activeTab, setActiveTab] = useState('backend')
  const [uploadedFile, setUploadedFile] = useState<File | null>(null)
  const [validation, setValidation] = useState<ValidationResult | null>(null)
  const [isValidating, setIsValidating] = useState(false)
  const [isUploading, setIsUploading] = useState(false)
  const [uploadResult, setUploadResult] = useState<any>(null)
  const [formData, setFormData] = useState({
    changelog: '',
    tags: '',
  })

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: {
      'application/gzip': ['.tar.gz', '.tgz'],
      'application/x-tar': ['.tar.gz'],
    },
    maxFiles: 1,
    maxSize: 200 * 1024 * 1024, // 200MB
    onDrop: handleFileDrop,
  })

  async function handleFileDrop(acceptedFiles: File[]) {
    const file = acceptedFiles[0]
    if (!file) return

    setUploadedFile(file)
    setValidation(null)
    setUploadResult(null)
    
    // Start validation
    setIsValidating(true)
    try {
      const formData = new FormData()
      formData.append('file', file)

      const response = await fetch('/api/modules/validate', {
        method: 'POST',
        body: formData,
      })

      if (response.ok) {
        const result = await response.json()
        setValidation(result)
      } else {
        const error = await response.json()
        setValidation({
          isValid: false,
          errors: [error.error || 'Validation failed'],
          warnings: [],
        })
      }
    } catch (error) {
      setValidation({
        isValid: false,
        errors: ['Failed to validate file'],
        warnings: [],
      })
    } finally {
      setIsValidating(false)
    }
  }

  async function handleUpload() {
    if (!uploadedFile || !validation?.isValid) return

    setIsUploading(true)
    try {
      const formDataPayload = new FormData()
      formDataPayload.append('file', uploadedFile)
      
      const moduleData = {
        name: validation.manifest!.name,
        kind: validation.manifest!.kind.toUpperCase(),
        shortDesc: validation.manifest!.meta?.description || '',
        license: validation.manifest!.license || 'MIT',
        tags: formData.tags.split(',').map(t => t.trim()).filter(Boolean),
        language: validation.manifest!.language || '',
        supportedEngines: validation.manifest!.supported_engines || [],
        minQcVersion: validation.manifest!.min_qc_version || '',
      }

      const versionData = {
        version: validation.manifest!.version,
        changelogMd: formData.changelog,
      }

      formDataPayload.append('moduleData', JSON.stringify(moduleData))
      formDataPayload.append('versionData', JSON.stringify(versionData))

      // First create the module (or get existing)
      let moduleSlug: string

      try {
        const moduleResponse = await fetch('/api/modules', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(moduleData),
        })

        if (moduleResponse.ok) {
          const moduleResult = await moduleResponse.json()
          moduleSlug = moduleResult.slug
        } else if (moduleResponse.status === 409) {
          // Module already exists, extract slug from name
          moduleSlug = moduleData.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')
        } else {
          throw new Error('Failed to create module')
        }
      } catch (error) {
        throw new Error('Failed to create or find module')
      }

      // Then upload the version
      const versionResponse = await fetch(`/api/modules/${moduleSlug}/versions`, {
        method: 'POST',
        body: formDataPayload,
      })

      if (versionResponse.ok) {
        const result = await versionResponse.json()
        setUploadResult(result)
        setUploadedFile(null)
        setValidation(null)
        setFormData({ changelog: '', tags: '' })
      } else {
        const error = await versionResponse.json()
        throw new Error(error.error || 'Upload failed')
      }
    } catch (error) {
      console.error('Upload error:', error)
      setUploadResult({
        error: error instanceof Error ? error.message : 'Upload failed'
      })
    } finally {
      setIsUploading(false)
    }
  }

  function clearFile() {
    setUploadedFile(null)
    setValidation(null)
    setUploadResult(null)
  }

  return (
    <PageBackground>
      <div className="py-8">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold tracking-tight">Upload Module</h1>
          <p className="text-xl text-muted-foreground">
            Share your quantum chemistry modules with the community
          </p>
        </div>

        {/* Upload Form */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="backend">Upload Backend</TabsTrigger>
            <TabsTrigger value="analyser">Upload Analyser</TabsTrigger>
          </TabsList>

          <TabsContent value={activeTab} className="space-y-6">
            {/* File Upload Area */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Upload className="h-5 w-5" />
                  <span>Upload {activeTab === 'backend' ? 'Backend' : 'Analyser'} Package</span>
                </CardTitle>
                <CardDescription>
                  Upload a .tar.gz file containing your module with a valid module.toml manifest
                </CardDescription>
              </CardHeader>
              <CardContent>
                {!uploadedFile ? (
                  <div
                    {...getRootProps()}
                    className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors ${
                      isDragActive ? 'border-primary bg-primary/5' : 'border-muted-foreground/25 hover:border-primary/50'
                    }`}
                  >
                    <input {...getInputProps()} />
                    <Upload className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                    <p className="text-lg font-medium mb-2">
                      {isDragActive ? 'Drop your file here' : 'Drag & drop your module package'}
                    </p>
                    <p className="text-sm text-muted-foreground mb-4">
                      or click to browse for files
                    </p>
                    <div className="text-xs text-muted-foreground">
                      Supports .tar.gz files up to 200MB
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
                      <div className="flex items-center space-x-3">
                        <FileText className="h-5 w-5" />
                        <div>
                          <div className="font-medium">{uploadedFile.name}</div>
                          <div className="text-sm text-muted-foreground">
                            {(uploadedFile.size / 1024 / 1024).toFixed(2)} MB
                          </div>
                        </div>
                      </div>
                      <Button variant="ghost" size="sm" onClick={clearFile}>
                        <X className="h-4 w-4" />
                      </Button>
                    </div>

                    {/* Validation Status */}
                    {isValidating && (
                      <div className="flex items-center space-x-2 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                        <Loader2 className="h-5 w-5 animate-spin text-blue-600" />
                        <span className="text-blue-800">Validating module package...</span>
                      </div>
                    )}

                    {validation && (
                      <div className="space-y-4">
                        {/* Validation Results */}
                        <div className={`p-4 rounded-lg border ${
                          validation.isValid 
                            ? 'bg-green-50 border-green-200' 
                            : 'bg-red-50 border-red-200'
                        }`}>
                          <div className="flex items-center space-x-2 mb-2">
                            {validation.isValid ? (
                              <CheckCircle className="h-5 w-5 text-green-600" />
                            ) : (
                              <AlertCircle className="h-5 w-5 text-red-600" />
                            )}
                            <span className={`font-medium ${
                              validation.isValid ? 'text-green-800' : 'text-red-800'
                            }`}>
                              {validation.isValid ? 'Validation Passed' : 'Validation Failed'}
                            </span>
                          </div>

                          {validation.errors.length > 0 && (
                            <div className="space-y-1">
                              <div className="text-sm font-medium text-red-800">Errors:</div>
                              {validation.errors.map((error, i) => (
                                <div key={i} className="text-sm text-red-700">• {error}</div>
                              ))}
                            </div>
                          )}

                          {validation.warnings.length > 0 && (
                            <div className="space-y-1 mt-2">
                              <div className="text-sm font-medium text-orange-800">Warnings:</div>
                              {validation.warnings.map((warning, i) => (
                                <div key={i} className="text-sm text-orange-700">• {warning}</div>
                              ))}
                            </div>
                          )}
                        </div>

                        {/* Module Info */}
                        {validation.manifest && (
                          <Card>
                            <CardHeader>
                              <CardTitle>Module Information</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                  <label className="text-sm font-medium">Name</label>
                                  <div className="text-sm text-muted-foreground">{validation.manifest.name}</div>
                                </div>
                                <div>
                                  <label className="text-sm font-medium">Version</label>
                                  <div className="text-sm text-muted-foreground">{validation.manifest.version}</div>
                                </div>
                                <div>
                                  <label className="text-sm font-medium">Type</label>
                                  <Badge variant={validation.manifest.kind === 'backend' ? 'default' : 'secondary'}>
                                    {validation.manifest.kind}
                                  </Badge>
                                </div>
                                <div>
                                  <label className="text-sm font-medium">Language</label>
                                  <div className="text-sm text-muted-foreground">
                                    {validation.manifest.language || 'Not specified'}
                                  </div>
                                </div>
                              </div>

                              {validation.manifest.supported_engines && validation.manifest.supported_engines.length > 0 && (
                                <div>
                                  <label className="text-sm font-medium">Supported Engines</label>
                                  <div className="flex flex-wrap gap-1 mt-1">
                                    {validation.manifest.supported_engines.map(engine => (
                                      <Badge key={engine} variant="outline">{engine}</Badge>
                                    ))}
                                  </div>
                                </div>
                              )}

                              {validation.manifest.meta?.description && (
                                <div>
                                  <label className="text-sm font-medium">Description</label>
                                  <div className="text-sm text-muted-foreground">{validation.manifest.meta.description}</div>
                                </div>
                              )}

                              {validation.files && (
                                <div>
                                  <label className="text-sm font-medium">Files ({validation.files.length})</label>
                                  <div className="text-sm text-muted-foreground">
                                    Entrypoint: {validation.manifest.entrypoint.file}
                                  </div>
                                </div>
                              )}
                            </CardContent>
                          </Card>
                        )}

                        {/* Additional Form Fields */}
                        {validation.isValid && (
                          <Card>
                            <CardHeader>
                              <CardTitle>Additional Information</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                              <div>
                                <label className="text-sm font-medium mb-2 block">Tags (comma-separated)</label>
                                <Input
                                  placeholder="e.g. dft, parallel, optimization"
                                  value={formData.tags}
                                  onChange={(e) => setFormData(prev => ({ ...prev, tags: e.target.value }))}
                                />
                                <div className="text-xs text-muted-foreground mt-1">
                                  Help others discover your module with relevant tags
                                </div>
                              </div>

                              <div>
                                <label className="text-sm font-medium mb-2 block">Changelog (optional)</label>
                                <textarea
                                  className="w-full h-24 px-3 py-2 border border-input rounded-md text-sm"
                                  placeholder="What's new in this version?"
                                  value={formData.changelog}
                                  onChange={(e) => setFormData(prev => ({ ...prev, changelog: e.target.value }))}
                                />
                              </div>
                            </CardContent>
                          </Card>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Upload Button */}
            {validation?.isValid && (
              <div className="flex justify-center">
                <Button
                  size="lg"
                  onClick={handleUpload}
                  disabled={isUploading}
                  className="min-w-[200px]"
                >
                  {isUploading ? (
                    <>
                      <Loader2 className="h-5 w-5 mr-2 animate-spin" />
                      Uploading...
                    </>
                  ) : (
                    <>
                      <Upload className="h-5 w-5 mr-2" />
                      Upload Module
                    </>
                  )}
                </Button>
              </div>
            )}

            {/* Upload Result */}
            {uploadResult && (
              <Card>
                <CardContent className="pt-6">
                  {uploadResult.error ? (
                    <div className="flex items-center space-x-2 text-red-600">
                      <AlertCircle className="h-5 w-5" />
                      <span>{uploadResult.error}</span>
                    </div>
                  ) : (
                    <div className="text-center space-y-4">
                      <div className="flex items-center justify-center space-x-2 text-green-600">
                        <CheckCircle className="h-6 w-6" />
                        <span className="text-lg font-medium">Upload Successful!</span>
                      </div>
                      <p className="text-muted-foreground">
                        Your module has been uploaded and is pending review. 
                        You'll be notified once it's approved and becomes publicly available.
                      </p>
                      {uploadResult.validation?.warnings && uploadResult.validation.warnings.length > 0 && (
                        <div className="text-left bg-orange-50 border border-orange-200 rounded-lg p-3">
                          <div className="text-sm font-medium text-orange-800 mb-1">Warnings:</div>
                          {uploadResult.validation.warnings.map((warning: string, i: number) => (
                            <div key={i} className="text-sm text-orange-700">• {warning}</div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </CardContent>
              </Card>
            )}
          </TabsContent>
        </Tabs>

        {/* Requirements & Guidelines */}
        <Card>
          <CardHeader>
            <CardTitle>Package Requirements</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-medium mb-2">Required Files</h3>
                <ul className="text-sm space-y-1 text-muted-foreground">
                  <li>• <code>module.toml</code> - Module manifest</li>
                  <li>• Entrypoint file specified in manifest</li>
                  <li>• <code>README.md</code> - Documentation (recommended)</li>
                </ul>
              </div>
              <div>
                <h3 className="font-medium mb-2">Guidelines</h3>
                <ul className="text-sm space-y-1 text-muted-foreground">
                  <li>• Follow semantic versioning (1.0.0)</li>
                  <li>• Include clear documentation</li>
                  <li>• Test with target QC version</li>
                  <li>• Use descriptive names and tags</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
          </div>
        </div>
      </div>
    </PageBackground>
  )
}
