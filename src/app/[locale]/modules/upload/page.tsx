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

export default function UploadPage({ params: { locale } }: { params: { locale: string } }) {
  const isZh = locale === 'zh'
  
  const [activeTab, setActiveTab] = useState('backend')
  const [uploadedFile, setUploadedFile] = useState<File | null>(null)
  const [validation, setValidation] = useState<ValidationResult | null>(null)
  const [isValidating, setIsValidating] = useState(false)
  const [isUploading, setIsUploading] = useState(false)
  const [uploadResult, setUploadResult] = useState<any>(null)
  const [formData, setFormData] = useState({
    changelog: '',
    tags: '',
    isPrerelease: false
  })

  function handleFileDrop(acceptedFiles: File[]) {
    const file = acceptedFiles[0]
    if (file) {
      setUploadedFile(file)
      validateModule(file)
    }
  }

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop: handleFileDrop,
    accept: {
      'application/zip': ['.zip'],
      'application/x-tar': ['.tar', '.tar.gz', '.tgz']
    },
    maxFiles: 1,
    multiple: false
  })

  async function validateModule(file: File) {
    setIsValidating(true)
    setValidation(null)
    
    try {
      const formData = new FormData()
      formData.append('file', file)
      
      const response = await fetch('/api/modules/validate', {
        method: 'POST',
        body: formData
      })
      
      if (response.ok) {
        const result = await response.json()
        setValidation(result)
      } else {
        const error = await response.text()
        setValidation({
          isValid: false,
          errors: [error || (isZh ? '验证失败' : 'Validation failed')],
          warnings: []
        })
      }
    } catch (error) {
      setValidation({
        isValid: false,
        errors: [isZh ? '验证过程中出现错误' : 'Error during validation'],
        warnings: []
      })
    } finally {
      setIsValidating(false)
    }
  }

  async function handleUpload() {
    if (!uploadedFile || !validation?.isValid) return
    
    setIsUploading(true)
    setUploadResult(null)
    
    try {
      const formDataToSend = new FormData()
      formDataToSend.append('file', uploadedFile)
      formDataToSend.append('changelog', formData.changelog)
      formDataToSend.append('tags', formData.tags)
      formDataToSend.append('isPrerelease', formData.isPrerelease.toString())
      
      const response = await fetch('/api/modules', {
        method: 'POST',
        body: formDataToSend
      })
      
      if (response.ok) {
        const result = await response.json()
        setUploadResult(result)
        clearFile()
      } else {
        const error = await response.text()
        setUploadResult({
          success: false,
          error: error || (isZh ? '上传失败' : 'Upload failed')
        })
      }
    } catch (error) {
      setUploadResult({
        success: false,
        error: isZh ? '上传过程中出现错误' : 'Error during upload'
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
          <h1 className="text-4xl font-bold tracking-tight text-white">
            {isZh ? '上传模块' : 'Upload Module'}
          </h1>
          <p className="text-xl text-white/70">
            {isZh 
              ? '分享您的后端和分析器模块到 QC 生态系统'
              : 'Share your backend and analyser modules to the QC ecosystem'
            }
          </p>
        </div>

        {/* Module Type Selection */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Upload className="h-5 w-5" />
              <span>{isZh ? '模块类型' : 'Module Type'}</span>
            </CardTitle>
            <CardDescription>
              {isZh 
                ? '选择您要上传的模块类型'
                : 'Select the type of module you want to upload'
              }
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="backend">
                  {isZh ? '后端模块' : 'Backend Module'}
                </TabsTrigger>
                <TabsTrigger value="analyser">
                  {isZh ? '分析器模块' : 'Analyser Module'}
                </TabsTrigger>
              </TabsList>
              
              <TabsContent value="backend" className="space-y-4">
                <div className="space-y-2">
                  <h3 className="font-semibold">{isZh ? '后端模块' : 'Backend Module'}</h3>
                  <p className="text-sm text-muted-foreground">
                    {isZh 
                      ? '后端模块为 QC 提供与量化化学软件包（如 ORCA、VASP、Gaussian）的接口'
                      : 'Backend modules provide interfaces between QC and quantum chemistry packages like ORCA, VASP, Gaussian'
                    }
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="outline">ORCA</Badge>
                    <Badge variant="outline">VASP</Badge>
                    <Badge variant="outline">Gaussian</Badge>
                    <Badge variant="outline">Q-Chem</Badge>
                  </div>
                </div>
              </TabsContent>
              
              <TabsContent value="analyser" className="space-y-4">
                <div className="space-y-2">
                  <h3 className="font-semibold">{isZh ? '分析器模块' : 'Analyser Module'}</h3>
                  <p className="text-sm text-muted-foreground">
                    {isZh 
                      ? '分析器模块处理计算结果，生成可视化和分析报告'
                      : 'Analyser modules process computational results and generate visualizations and analysis reports'
                    }
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="outline">{isZh ? '分子轨道' : 'Molecular Orbitals'}</Badge>
                    <Badge variant="outline">{isZh ? '密度图' : 'Density Maps'}</Badge>
                    <Badge variant="outline">{isZh ? '性质计算' : 'Property Analysis'}</Badge>
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        {/* File Upload */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <FileText className="h-5 w-5" />
              <span>{isZh ? '模块文件' : 'Module File'}</span>
            </CardTitle>
            <CardDescription>
              {isZh 
                ? '上传您的模块压缩包（.zip 或 .tar.gz）'
                : 'Upload your module package (.zip or .tar.gz)'
              }
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {!uploadedFile ? (
              <div
                {...getRootProps()}
                className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors ${
                  isDragActive 
                    ? 'border-primary bg-primary/5' 
                    : 'border-muted-foreground/25 hover:border-primary/50'
                }`}
              >
                <input {...getInputProps()} />
                <Upload className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                <h3 className="font-semibold mb-2">
                  {isZh ? '拖拽文件到此处' : 'Drag and drop your module here'}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {isZh ? '或点击选择文件（支持 .zip, .tar.gz）' : 'or click to select files (.zip, .tar.gz supported)'}
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {/* File Info */}
                <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
                  <div className="flex items-center space-x-3">
                    <FileText className="h-8 w-8 text-primary" />
                    <div>
                      <div className="font-medium">{uploadedFile.name}</div>
                      <div className="text-sm text-muted-foreground">
                        {(uploadedFile.size / (1024 * 1024)).toFixed(2)} MB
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
                    <span className="text-blue-800">
                      {isZh ? '正在验证模块...' : 'Validating module...'}
                    </span>
                  </div>
                )}

                {validation && (
                  <div className={`p-4 rounded-lg border ${
                    validation.isValid 
                      ? 'bg-green-50 border-green-200' 
                      : 'bg-red-50 border-red-200'
                  }`}>
                    <div className="flex items-center space-x-2 mb-3">
                      {validation.isValid ? (
                        <CheckCircle className="h-5 w-5 text-green-600" />
                      ) : (
                        <AlertCircle className="h-5 w-5 text-red-600" />
                      )}
                      <span className={`font-medium ${
                        validation.isValid ? 'text-green-800' : 'text-red-800'
                      }`}>
                        {validation.isValid 
                          ? (isZh ? '验证通过' : 'Validation Passed')
                          : (isZh ? '验证失败' : 'Validation Failed')
                        }
                      </span>
                    </div>

                    {validation.errors.length > 0 && (
                      <div className="space-y-1">
                        <div className="text-sm font-medium text-red-800">
                          {isZh ? '错误：' : 'Errors:'}
                        </div>
                        {validation.errors.map((error, index) => (
                          <div key={index} className="text-sm text-red-700">
                            • {error}
                          </div>
                        ))}
                      </div>
                    )}

                    {validation.warnings.length > 0 && (
                      <div className="space-y-1 mt-3">
                        <div className="text-sm font-medium text-yellow-800">
                          {isZh ? '警告：' : 'Warnings:'}
                        </div>
                        {validation.warnings.map((warning, index) => (
                          <div key={index} className="text-sm text-yellow-700">
                            • {warning}
                          </div>
                        ))}
                      </div>
                    )}

                    {validation.manifest && (
                      <div className="mt-4 p-3 bg-white rounded border">
                        <div className="text-sm font-medium mb-2">
                          {isZh ? '模块信息：' : 'Module Info:'}
                        </div>
                        <div className="grid grid-cols-2 gap-2 text-sm">
                          <div><span className="font-medium">{isZh ? '名称：' : 'Name:'}</span> {validation.manifest.name}</div>
                          <div><span className="font-medium">{isZh ? '版本：' : 'Version:'}</span> {validation.manifest.version}</div>
                          <div><span className="font-medium">{isZh ? '类型：' : 'Type:'}</span> {validation.manifest.kind}</div>
                          <div><span className="font-medium">{isZh ? '许可证：' : 'License:'}</span> {validation.manifest.license}</div>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Upload Form */}
                {validation?.isValid && (
                  <div className="space-y-4 p-4 border rounded-lg">
                    <h3 className="font-semibold">{isZh ? '发布信息' : 'Release Information'}</h3>
                    
                    <div className="space-y-2">
                      <label className="text-sm font-medium">
                        {isZh ? '更新日志' : 'Changelog'}
                      </label>
                      <textarea
                        value={formData.changelog}
                        onChange={(e) => setFormData(prev => ({ ...prev, changelog: e.target.value }))}
                        placeholder={isZh ? '描述此版本的更改...' : 'Describe what changed in this version...'}
                        className="w-full p-2 border rounded-md h-24 resize-none"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium">
                        {isZh ? '标签（可选）' : 'Tags (Optional)'}
                      </label>
                      <Input
                        value={formData.tags}
                        onChange={(e) => setFormData(prev => ({ ...prev, tags: e.target.value }))}
                        placeholder={isZh ? '用逗号分隔，例如：dft,optimization' : 'Comma separated, e.g.: dft,optimization'}
                      />
                    </div>

                    <div className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        id="prerelease"
                        checked={formData.isPrerelease}
                        onChange={(e) => setFormData(prev => ({ ...prev, isPrerelease: e.target.checked }))}
                        className="rounded"
                      />
                      <label htmlFor="prerelease" className="text-sm">
                        {isZh ? '这是预发布版本' : 'This is a pre-release'}
                      </label>
                    </div>

                    <Button
                      onClick={handleUpload}
                      disabled={isUploading || !validation?.isValid}
                      className="w-full"
                    >
                      {isUploading ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          {isZh ? '上传中...' : 'Uploading...'}
                        </>
                      ) : (
                        <>
                          <Upload className="mr-2 h-4 w-4" />
                          {isZh ? '上传模块' : 'Upload Module'}
                        </>
                      )}
                    </Button>
                  </div>
                )}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Upload Result */}
        {uploadResult && (
          <Card>
            <CardContent className="p-6">
              <div className={`flex items-center space-x-2 ${
                uploadResult.success ? 'text-green-600' : 'text-red-600'
              }`}>
                {uploadResult.success ? (
                  <CheckCircle className="h-5 w-5" />
                ) : (
                  <AlertCircle className="h-5 w-5" />
                )}
                <span className="font-medium">
                  {uploadResult.success 
                    ? (isZh ? '上传成功！' : 'Upload Successful!')
                    : (isZh ? '上传失败' : 'Upload Failed')
                  }
                </span>
              </div>
              
              {uploadResult.success ? (
                <div className="mt-4 space-y-2">
                  <p className="text-sm text-muted-foreground">
                    {isZh 
                      ? '您的模块已成功提交，正在等待审核。'
                      : 'Your module has been submitted successfully and is pending review.'
                    }
                  </p>
                  {uploadResult.moduleId && (
                    <p className="text-sm">
                      <span className="font-medium">{isZh ? '模块ID：' : 'Module ID:'}</span> {uploadResult.moduleId}
                    </p>
                  )}
                </div>
              ) : (
                <div className="mt-4">
                  <p className="text-sm text-red-600">
                    {uploadResult.error || (isZh ? '未知错误' : 'Unknown error')}
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        )}
          </div>
        </div>
      </div>
    </PageBackground>
  )
}