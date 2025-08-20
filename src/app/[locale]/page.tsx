import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { HeroGlassCard, ContentGlassCard } from '@/components/ui/glass-card'
import { 
  Zap, 
  Settings, 
  RefreshCw, 
  Layers, 
  Download, 
  ArrowRight,
  Code,
  FileText,
  Users
} from 'lucide-react'

async function getLatestRelease() {
  try {
    const response = await fetch(`${process.env.NEXTAUTH_URL || 'http://localhost:3000'}/api/releases/latest`, {
      cache: 'no-store'
    })
    if (response.ok) {
      return await response.json()
    }
  } catch (error) {
    console.error('Failed to fetch latest release:', error)
  }
  return null
}

async function getPopularModules() {
  try {
    const response = await fetch(`${process.env.NEXTAUTH_URL || 'http://localhost:3000'}/api/modules?sort=downloads&pageSize=6`, {
      cache: 'no-store'
    })
    if (response.ok) {
      const data = await response.json()
      return data.modules || []
    }
  } catch (error) {
    console.error('Failed to fetch popular modules:', error)
  }
  return []
}

export default async function HomePage({ params: { locale } }: { params: { locale: string } }) {
  const [latestRelease, popularModules] = await Promise.all([
    getLatestRelease(),
    getPopularModules()
  ])

  // 注意：在服务端组件中我们不能直接使用 useTranslations hook
  // 我们需要为每种语言创建静态内容或使用客户端组件
  const isZh = locale === 'zh'

  const content = {
    zh: {
      title: '量化化学',
      subtitle: '自动化计算脚本',
      description: '专业的化学和材料建模自动化脚本中心。构建、分享和发现强大的计算工作流模块。',
      quickStart: '快速开始',
      downloadQc: '下载 QC',
      coreFeatures: '核心特性',
      featuresDescription: '为计算化学家和材料科学家构建，需要可靠、可扩展的研究工作流自动化。',
      features: [
        {
          title: '并行执行',
          description: '高级并行调度支持，通过 NCORE_PER_STRUCT 实现最佳资源利用'
        },
        {
          title: 'TOML 配置',
          description: '清晰、人类可读的配置文件，支持验证和模式'
        },
        {
          title: '错误恢复',
          description: '智能重试机制和自动错误检测，确保工作流稳定'
        },
        {
          title: '多后端支持',
          description: '与 ORCA、VASP、Gaussian 等量化化学软件包无缝集成'
        }
      ],
      browseBacks: '浏览后端',
      browseAnalysers: '浏览分析器',
      joinCommunity: '加入社区',
      popularModules: '热门模块',
      popularDescription: '发现我们生态系统中下载量最高的模块',
      viewAllModules: '查看所有模块',
      gettingStarted: '几分钟内开始使用',
      step1: '下载 QC',
      step1Desc: '获取最新的 QC 框架并设置您的计算环境',
      step2: '安装模块',
      step2Desc: '浏览并安装适合您研究需求的后端和分析器',
      step3: '运行计算',
      step3Desc: '执行并行计算，具有自动错误恢复和监控功能',
      readGuide: '阅读完整指南'
    },
    en: {
      title: 'Quantum Chemistry',
      subtitle: 'Automation Scripts',
      description: 'The central hub for quantum chemistry and materials modeling automation scripts. Build, share, and discover powerful modules for your computational workflows.',
      quickStart: 'Quick Start',
      downloadQc: 'Download QC',
      coreFeatures: 'Core Features',
      featuresDescription: 'Built for computational chemists and materials scientists who need reliable, scalable automation for their research workflows.',
      features: [
        {
          title: 'Parallel Execution',
          description: 'Advanced parallel scheduling with NCORE_PER_STRUCT support for optimal resource utilization'
        },
        {
          title: 'TOML Configuration',
          description: 'Clean, human-readable configuration files with validation and schema support'
        },
        {
          title: 'Error Recovery',
          description: 'Intelligent retry mechanisms and automatic error detection for robust workflows'
        },
        {
          title: 'Multi-Backend Support',
          description: 'Seamless integration with ORCA, VASP, Gaussian, and other quantum chemistry packages'
        }
      ],
      browseBacks: 'Browse Backends',
      browseAnalysers: 'Browse Analysers',
      joinCommunity: 'Join Community',
      popularModules: 'Popular Modules',
      popularDescription: 'Discover the most downloaded modules in our ecosystem',
      viewAllModules: 'View All Modules',
      gettingStarted: 'Get Started in Minutes',
      step1: 'Download QC',
      step1Desc: 'Get the latest QC framework and set up your computational environment',
      step2: 'Install Modules',
      step2Desc: 'Browse and install backends and analysers that fit your research needs',
      step3: 'Run Calculations',
      step3Desc: 'Execute parallel calculations with automatic error recovery and monitoring',
      readGuide: 'Read Full Guide'
    }
  }

  const t = content[isZh ? 'zh' : 'en']
  const features = [Zap, Settings, RefreshCw, Layers]

  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="relative min-h-screen bg-hero overlay-dark-strong flex items-center justify-center">
        <div className="container mx-auto px-4 py-24 content-layer">
          <div className="max-w-5xl mx-auto text-center space-y-12">
            <HeroGlassCard className="animate-fade-in">
              <div className="space-y-8">
                <div className="space-y-6">
                  <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white">
                    {t.title}
                    <span className="text-gradient block mt-2">{t.subtitle}</span>
                  </h1>
                  <p className="text-xl md:text-2xl text-white/80 max-w-3xl mx-auto leading-relaxed">
                    {t.description}
                  </p>
                </div>
                
                <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
                  <Link href={`/${locale}/intro`}>
                    <Button size="lg" className="min-w-[180px] h-14 text-lg btn-hover bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-400 hover:to-purple-500 glow-blue">
                      {t.quickStart}
                      <ArrowRight className="ml-3 h-6 w-6" />
                    </Button>
                  </Link>
                  <Link href={`/${locale}/download`}>
                    <Button variant="outline" size="lg" className="min-w-[180px] h-14 text-lg btn-hover border-white/30 bg-white/10 hover:bg-white/20 text-white hover:text-blue-300">
                      <Download className="mr-3 h-6 w-6" />
                      {t.downloadQc}
                    </Button>
                  </Link>
                </div>

                {/* Latest Release Banner */}
                {latestRelease && (
                  <div className="inline-flex items-center space-x-3 bg-black/30 backdrop-blur-sm px-6 py-3 rounded-full border border-white/20 animate-scale-in">
                    <Badge variant="secondary" className="bg-gradient-to-r from-green-500 to-emerald-500 text-white border-0">
                      {isZh ? '最新' : 'Latest'}
                    </Badge>
                    <span className="text-white/90 font-medium">
                      QC v{latestRelease.version} {isZh ? '现已可用' : 'is now available'}
                    </span>
                    <Link href={`/${locale}/download`} className="text-blue-300 hover:text-blue-200 font-medium hover:underline transition-colors">
                      {isZh ? '立即下载' : 'Download now'} →
                    </Link>
                  </div>
                )}
              </div>
            </HeroGlassCard>
          </div>
        </div>
        
        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 content-layer">
          <div className="animate-bounce">
            <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
              <div className="w-1 h-3 bg-white/50 rounded-full mt-2 animate-pulse"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-dark-100">
        <div className="container mx-auto px-4">
          <div className="space-y-16">
            <div className="text-center space-y-6 animate-fade-in">
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white">{t.coreFeatures}</h2>
              <p className="text-white/70 text-xl max-w-3xl mx-auto leading-relaxed">
                {t.featuresDescription}
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {t.features.map((feature, index) => {
                const Icon = features[index]
                return (
                  <ContentGlassCard key={index} className="text-center group hover:scale-105 transition-all duration-300">
                    <div className="space-y-6">
                      <div className="mx-auto w-16 h-16 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-xl flex items-center justify-center group-hover:from-blue-400/30 group-hover:to-purple-400/30 transition-all duration-300">
                        <Icon className="h-8 w-8 text-blue-400 group-hover:text-blue-300 transition-colors duration-300" />
                      </div>
                      <div className="space-y-3">
                        <h3 className="text-xl font-semibold text-white">{feature.title}</h3>
                        <p className="text-white/60 leading-relaxed">{feature.description}</p>
                      </div>
                    </div>
                  </ContentGlassCard>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Quick Access Section */}
      <section className="py-24 bg-dark-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <ContentGlassCard className="group">
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="w-14 h-14 bg-gradient-to-br from-blue-500/20 to-blue-600/20 rounded-xl flex items-center justify-center group-hover:from-blue-400/30 group-hover:to-blue-500/30 transition-all duration-300">
                    <Code className="h-7 w-7 text-blue-400" />
                  </div>
                  <h3 className="text-xl font-semibold text-white">{t.browseBacks}</h3>
                </div>
                <p className="text-white/60 leading-relaxed">
                  {isZh 
                    ? '发现用于 ORCA、VASP、Gaussian 等量化化学软件包的后端'
                    : 'Discover backends for ORCA, VASP, Gaussian, and other quantum chemistry packages'
                  }
                </p>
                <Link href={`/${locale}/modules/backends`}>
                  <Button variant="outline" className="w-full btn-hover border-blue-500/30 bg-blue-500/10 hover:bg-blue-500/20 text-blue-300 hover:text-blue-200">
                    {isZh ? '查看后端' : 'View Backends'}
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </ContentGlassCard>

            <ContentGlassCard className="group">
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="w-14 h-14 bg-gradient-to-br from-green-500/20 to-green-600/20 rounded-xl flex items-center justify-center group-hover:from-green-400/30 group-hover:to-green-500/30 transition-all duration-300">
                    <FileText className="h-7 w-7 text-green-400" />
                  </div>
                  <h3 className="text-xl font-semibold text-white">{t.browseAnalysers}</h3>
                </div>
                <p className="text-white/60 leading-relaxed">
                  {isZh
                    ? '查找分子轨道、密度图和性质计算的分析工具'
                    : 'Find analysis tools for molecular orbitals, density maps, and property calculations'
                  }
                </p>
                <Link href={`/${locale}/modules/analysers`}>
                  <Button variant="outline" className="w-full btn-hover border-green-500/30 bg-green-500/10 hover:bg-green-500/20 text-green-300 hover:text-green-200">
                    {isZh ? '查看分析器' : 'View Analysers'}
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </ContentGlassCard>

            <ContentGlassCard className="group">
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="w-14 h-14 bg-gradient-to-br from-purple-500/20 to-purple-600/20 rounded-xl flex items-center justify-center group-hover:from-purple-400/30 group-hover:to-purple-500/30 transition-all duration-300">
                    <Users className="h-7 w-7 text-purple-400" />
                  </div>
                  <h3 className="text-xl font-semibold text-white">{t.joinCommunity}</h3>
                </div>
                <p className="text-white/60 leading-relaxed">
                  {isZh
                    ? '上传您自己的模块并为不断增长的 QC 自动化生态系统做出贡献'
                    : 'Upload your own modules and contribute to the growing QC automation ecosystem'
                  }
                </p>
                <Link href={`/${locale}/modules/upload`}>
                  <Button variant="outline" className="w-full btn-hover border-purple-500/30 bg-purple-500/10 hover:bg-purple-500/20 text-purple-300 hover:text-purple-200">
                    {isZh ? '上传模块' : 'Upload Module'}
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </ContentGlassCard>
          </div>
        </div>
      </section>

      {/* Popular Modules Section */}
      {popularModules.length > 0 && (
        <section className="bg-muted/50">
          <div className="container mx-auto px-4 py-16">
            <div className="space-y-8">
              <div className="text-center space-y-4">
                <h2 className="text-3xl font-bold tracking-tight">{t.popularModules}</h2>
                <p className="text-muted-foreground text-lg">
                  {t.popularDescription}
                </p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {popularModules.slice(0, 6).map((module: any) => (
                  <Card key={module.id} className="hover:shadow-md transition-shadow">
                    <CardHeader>
                      <div className="flex items-center space-x-2">
                        <Badge variant={module.kind === 'BACKEND' ? 'default' : 'secondary'}>
                          {isZh ? (module.kind === 'BACKEND' ? '后端' : '分析器') : module.kind.toLowerCase()}
                        </Badge>
                        {module.language && (
                          <Badge variant="outline">{module.language}</Badge>
                        )}
                      </div>
                      <CardTitle className="text-lg">
                        <Link 
                          href={`/${locale}/modules/${module.kind.toLowerCase()}s/${module.slug}`}
                          className="hover:text-primary transition-colors"
                        >
                          {module.name}
                        </Link>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription className="line-clamp-2 mb-4">
                        {module.shortDesc || (isZh ? '暂无描述' : 'No description available')}
                      </CardDescription>
                      <div className="flex items-center justify-between text-sm text-muted-foreground">
                        <span>{module.totalDownloads} {isZh ? '下载' : 'downloads'}</span>
                        <span>★ {module.avgRating.toFixed(1)}</span>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
              
              <div className="text-center">
                <Link href={`/${locale}/modules/backends`}>
                  <Button variant="outline">
                    {t.viewAllModules}
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Getting Started Section */}
      <section className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h2 className="text-3xl font-bold tracking-tight">{t.gettingStarted}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="space-y-4">
              <div className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto font-bold text-lg">
                1
              </div>
              <h3 className="text-xl font-semibold">{t.step1}</h3>
              <p className="text-muted-foreground">
                {t.step1Desc}
              </p>
            </div>
            <div className="space-y-4">
              <div className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto font-bold text-lg">
                2
              </div>
              <h3 className="text-xl font-semibold">{t.step2}</h3>
              <p className="text-muted-foreground">
                {t.step2Desc}
              </p>
            </div>
            <div className="space-y-4">
              <div className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto font-bold text-lg">
                3
              </div>
              <h3 className="text-xl font-semibold">{t.step3}</h3>
              <p className="text-muted-foreground">
                {t.step3Desc}
              </p>
            </div>
          </div>
          <Link href={`/${locale}/intro`}>
            <Button size="lg">
              {t.readGuide}
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  )
}
