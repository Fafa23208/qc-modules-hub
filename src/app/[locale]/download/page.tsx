'use client'

import { useState, useEffect } from 'react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { ContentGlassCard } from '@/components/ui/glass-card'
import { useTranslations } from 'next-intl'
import { formatDate, formatFileSize } from '@/lib/utils'
import { Download, CheckCircle, Calendar, FileText, Search, Filter, Loader2 } from 'lucide-react'
import { PageBackground } from '@/components/common/PageBackground'

interface Release {
  id: string
  version: string
  channel: 'STABLE' | 'PRE' | 'DEV'
  description: string | null
  downloadUrl: string
  fileSize: number | null
  downloadCount: number
  publishedAt: Date | null
  createdAt: Date
}

export default function DownloadPage({ params: { locale } }: { params: { locale: string } }) {
  const t = useTranslations('download')
  const isZh = locale === 'zh'
  
  const [releases, setReleases] = useState<Release[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [channelFilter, setChannelFilter] = useState<string>('ALL')

  useEffect(() => {
    fetchReleases()
  }, [])

  const fetchReleases = async () => {
    setLoading(true)
    try {
      const response = await fetch('/api/releases?pageSize=50')
      if (response.ok) {
        const data = await response.json()
        setReleases(data.releases || [])
      }
    } catch (error) {
      console.error('Failed to fetch releases:', error)
    } finally {
      setLoading(false)
    }
  }

  const filteredReleases = releases.filter(release => {
    const matchesSearch = !searchQuery || 
      release.version.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (release.description && release.description.toLowerCase().includes(searchQuery.toLowerCase()))
    
    const matchesChannel = channelFilter === 'ALL' || release.channel === channelFilter
    
    return matchesSearch && matchesChannel
  })

  const latestStable = releases.find(r => r.channel === 'STABLE')
  const latestPre = releases.find(r => r.channel === 'PRE')

  const getChannelColor = (channel: string) => {
    switch (channel) {
      case 'STABLE': return 'bg-green-500/20 border-green-400/30 text-green-300'
      case 'PRE': return 'bg-yellow-500/20 border-yellow-400/30 text-yellow-300'
      case 'DEV': return 'bg-red-500/20 border-red-400/30 text-red-300'
      default: return 'bg-gray-500/20 border-gray-400/30 text-gray-300'
    }
  }

  const getChannelLabel = (channel: string) => {
    if (isZh) {
      switch (channel) {
        case 'STABLE': return '稳定版'
        case 'PRE': return '预发布'
        case 'DEV': return '开发版'
        default: return channel
      }
    }
    return channel
  }

  return (
    <PageBackground>
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-6xl mx-auto space-y-12">
          {/* Header */}
          <div className="text-center space-y-6 animate-fade-in">
            <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-white">
              {isZh ? '下载 QC' : 'Download QC'}
            </h1>
            <p className="text-xl md:text-2xl text-white/80 max-w-3xl mx-auto">
              {isZh 
                ? '获取 QC 框架的最新版本，开始自动化您的量化化学工作流程'
                : 'Get the latest version of the QC framework and start automating your quantum chemistry workflows'
              }
            </p>
          </div>

          {/* Latest Releases */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Stable Release */}
            {latestStable && (
              <ContentGlassCard className="border-l-4 border-l-green-400">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="flex items-center space-x-3 mb-2">
                        <CheckCircle className="h-6 w-6 text-green-400" />
                        <h3 className="text-xl font-semibold text-white">
                          {isZh ? '最新稳定版' : 'Latest Stable'}
                        </h3>
                      </div>
                      <p className="text-white/70 text-sm">
                        {isZh ? '推荐用于生产环境' : 'Recommended for production use'}
                      </p>
                    </div>
                    <Badge variant="outline" className={getChannelColor(latestStable.channel)}>
                      {getChannelLabel(latestStable.channel)}
                    </Badge>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <h4 className="text-lg font-medium text-white">v{latestStable.version}</h4>
                      <p className="text-white/60 text-sm">
                        {latestStable.description || (isZh ? '稳定版本，适合日常使用' : 'Stable version for daily use')}
                      </p>
                    </div>

                    <div className="flex items-center justify-between text-sm text-white/50">
                      <div className="flex items-center space-x-1">
                        <Calendar className="h-4 w-4" />
                        <span>{formatDate(latestStable.publishedAt)}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Download className="h-4 w-4" />
                        <span>{latestStable.downloadCount}</span>
                      </div>
                    </div>

                    <Button 
                      asChild 
                      className="w-full bg-green-500 hover:bg-green-600 text-white border-0"
                    >
                      <a href={latestStable.downloadUrl} download>
                        <Download className="mr-2 h-4 w-4" />
                        {isZh ? '下载稳定版' : 'Download Stable'}
                        {latestStable.fileSize && (
                          <span className="ml-2 text-xs opacity-80">
                            ({formatFileSize(latestStable.fileSize)})
                          </span>
                        )}
                      </a>
                    </Button>
                  </div>
                </div>
              </ContentGlassCard>
            )}

            {/* Pre-release */}
            {latestPre && (
              <ContentGlassCard className="border-l-4 border-l-yellow-400">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="flex items-center space-x-3 mb-2">
                        <FileText className="h-6 w-6 text-yellow-400" />
                        <h3 className="text-xl font-semibold text-white">
                          {isZh ? '预发布版' : 'Pre-release'}
                        </h3>
                      </div>
                      <p className="text-white/70 text-sm">
                        {isZh ? '最新功能，可能不稳定' : 'Latest features, may be unstable'}
                      </p>
                    </div>
                    <Badge variant="outline" className={getChannelColor(latestPre.channel)}>
                      {getChannelLabel(latestPre.channel)}
                    </Badge>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <h4 className="text-lg font-medium text-white">v{latestPre.version}</h4>
                      <p className="text-white/60 text-sm">
                        {latestPre.description || (isZh ? '预发布版本，包含最新功能' : 'Pre-release with latest features')}
                      </p>
                    </div>

                    <div className="flex items-center justify-between text-sm text-white/50">
                      <div className="flex items-center space-x-1">
                        <Calendar className="h-4 w-4" />
                        <span>{formatDate(latestPre.publishedAt)}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Download className="h-4 w-4" />
                        <span>{latestPre.downloadCount}</span>
                      </div>
                    </div>

                    <Button 
                      asChild 
                      variant="outline" 
                      className="w-full border-yellow-400/30 bg-yellow-500/10 hover:bg-yellow-500/20 text-yellow-300"
                    >
                      <a href={latestPre.downloadUrl} download>
                        <Download className="mr-2 h-4 w-4" />
                        {isZh ? '下载预发布版' : 'Download Pre-release'}
                        {latestPre.fileSize && (
                          <span className="ml-2 text-xs opacity-80">
                            ({formatFileSize(latestPre.fileSize)})
                          </span>
                        )}
                      </a>
                    </Button>
                  </div>
                </div>
              </ContentGlassCard>
            )}
          </div>

          {/* Search and Filter */}
          <ContentGlassCard>
            <div className="space-y-6">
              <div className="flex items-center space-x-3">
                <Filter className="h-6 w-6 text-blue-400" />
                <h2 className="text-xl font-semibold text-white">
                  {isZh ? '全部版本' : 'All Versions'}
                </h2>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-white/50" />
                  <Input
                    placeholder={isZh ? '搜索版本...' : 'Search versions...'}
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-9 bg-white/10 border-white/20 text-white placeholder:text-white/50"
                  />
                </div>
                <select
                  value={channelFilter}
                  onChange={(e) => setChannelFilter(e.target.value)}
                  className="px-3 py-2 border border-white/20 bg-white/10 text-white rounded-md text-sm"
                >
                  <option value="ALL" className="bg-dark-300 text-white">{isZh ? '所有渠道' : 'All Channels'}</option>
                  <option value="STABLE" className="bg-dark-300 text-white">{isZh ? '稳定版' : 'Stable'}</option>
                  <option value="PRE" className="bg-dark-300 text-white">{isZh ? '预发布' : 'Pre-release'}</option>
                  <option value="DEV" className="bg-dark-300 text-white">{isZh ? '开发版' : 'Development'}</option>
                </select>
              </div>
            </div>
          </ContentGlassCard>

          {/* Releases List */}
          <div className="space-y-4">
            {loading && (
              <div className="flex items-center justify-center py-16">
                <Loader2 className="h-8 w-8 animate-spin text-blue-400" />
              </div>
            )}

            {!loading && filteredReleases.length === 0 && (
              <ContentGlassCard>
                <div className="text-center py-16">
                  <p className="text-white/70">
                    {isZh ? '未找到匹配的版本' : 'No matching versions found'}
                  </p>
                </div>
              </ContentGlassCard>
            )}

            {!loading && filteredReleases.map((release) => (
              <ContentGlassCard key={release.id}>
                <div className="flex items-center justify-between">
                  <div className="space-y-2">
                    <div className="flex items-center space-x-3">
                      <h3 className="text-lg font-medium text-white">v{release.version}</h3>
                      <Badge variant="outline" className={getChannelColor(release.channel)}>
                        {getChannelLabel(release.channel)}
                      </Badge>
                    </div>
                    
                    {release.description && (
                      <p className="text-white/70 text-sm max-w-2xl">
                        {release.description}
                      </p>
                    )}
                    
                    <div className="flex items-center space-x-4 text-xs text-white/50">
                      <div className="flex items-center space-x-1">
                        <Calendar className="h-3 w-3" />
                        <span>{formatDate(release.publishedAt)}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Download className="h-3 w-3" />
                        <span>{release.downloadCount} {isZh ? '次下载' : 'downloads'}</span>
                      </div>
                      {release.fileSize && (
                        <span>{formatFileSize(release.fileSize)}</span>
                      )}
                    </div>
                  </div>

                  <Button
                    asChild
                    variant="outline"
                    className="border-white/20 bg-white/5 hover:bg-white/10 text-white"
                  >
                    <a href={release.downloadUrl} download>
                      <Download className="mr-2 h-4 w-4" />
                      {isZh ? '下载' : 'Download'}
                    </a>
                  </Button>
                </div>
              </ContentGlassCard>
            ))}
          </div>

          {/* Installation Instructions */}
          <ContentGlassCard>
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-white">
                {isZh ? '安装说明' : 'Installation Instructions'}
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-blue-300">
                    {isZh ? 'Linux/macOS' : 'Linux/macOS'}
                  </h3>
                  <div className="bg-black/30 p-4 rounded-lg font-mono text-sm text-green-300 border border-white/10">
                    <div># {isZh ? '解压下载的文件' : 'Extract downloaded file'}</div>
                    <div>tar -xzf qc-*.tar.gz</div>
                    <div># {isZh ? '进入目录并安装' : 'Enter directory and install'}</div>
                    <div>cd qc-* && ./install.sh</div>
                    <div># {isZh ? '验证安装' : 'Verify installation'}</div>
                    <div>qc --version</div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-blue-300">
                    {isZh ? 'Windows' : 'Windows'}
                  </h3>
                  <div className="bg-black/30 p-4 rounded-lg font-mono text-sm text-green-300 border border-white/10">
                    <div># {isZh ? '解压zip文件' : 'Extract zip file'}</div>
                    <div>Expand-Archive qc-*.zip</div>
                    <div># {isZh ? '运行安装脚本' : 'Run install script'}</div>
                    <div>cd qc-* && ./install.bat</div>
                    <div># {isZh ? '验证安装' : 'Verify installation'}</div>
                    <div>qc --version</div>
                  </div>
                </div>
              </div>

              <div className="bg-blue-500/10 border border-blue-400/30 rounded-lg p-4">
                <h4 className="font-semibold text-blue-300 mb-2">
                  {isZh ? '系统要求' : 'System Requirements'}
                </h4>
                <ul className="text-white/70 text-sm space-y-1">
                  <li>• {isZh ? 'Python 3.8 或更高版本' : 'Python 3.8 or higher'}</li>
                  <li>• {isZh ? '至少 2GB 可用内存' : 'At least 2GB available memory'}</li>
                  <li>• {isZh ? '支持的量化化学软件包（ORCA、VASP 等）' : 'Supported quantum chemistry packages (ORCA, VASP, etc.)'}</li>
                </ul>
              </div>
            </div>
          </ContentGlassCard>
        </div>
      </div>
    </PageBackground>
  )
}
