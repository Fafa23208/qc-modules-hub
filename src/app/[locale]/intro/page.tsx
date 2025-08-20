'use client'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { ContentGlassCard } from '@/components/ui/glass-card'
import { useTranslations } from 'next-intl'
import Link from 'next/link'
import { FileText, Terminal, Settings, Play, HelpCircle, Download } from 'lucide-react'
import { PageBackground } from '@/components/common/PageBackground'

export default function IntroPage({ params: { locale } }: { params: { locale: string } }) {
  const t = useTranslations('intro')
  const isZh = locale === 'zh'

  return (
    <PageBackground>
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto space-y-12">
          {/* Header */}
          <div className="text-center space-y-6 animate-fade-in">
            <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-white">
              {isZh ? 'QC 快速入门指南' : 'QC Quick Start Guide'}
            </h1>
            <p className="text-xl md:text-2xl text-white/80 max-w-3xl mx-auto">
              {isZh ? '量化化学自动化的完整使用指南' : 'Complete guide to quantum chemistry automation'}
            </p>
          </div>

          {/* Table of Contents */}
          <ContentGlassCard>
            <div className="space-y-6">
              <div className="flex items-center space-x-3">
                <FileText className="h-6 w-6 text-blue-400" />
                <h2 className="text-xl font-semibold text-white">
                  {isZh ? '目录' : 'Table of Contents'}
                </h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <ul className="space-y-2">
                  <li><a href="#introduction" className="text-blue-300 hover:text-blue-200 transition-colors">{isZh ? '项目介绍与理念' : 'Project Introduction & Philosophy'}</a></li>
                  <li><a href="#structure" className="text-blue-300 hover:text-blue-200 transition-colors">{isZh ? '目录与文件规范' : 'Directory & File Conventions'}</a></li>
                  <li><a href="#quickstart" className="text-blue-300 hover:text-blue-200 transition-colors">{isZh ? '快速开始指南' : 'Quick Start Guide'}</a></li>
                </ul>
                <ul className="space-y-2">
                  <li><a href="#parallel" className="text-blue-300 hover:text-blue-200 transition-colors">{isZh ? '并行执行' : 'Parallel Execution'}</a></li>
                  <li><a href="#config" className="text-blue-300 hover:text-blue-200 transition-colors">{isZh ? '配置文件' : 'Configuration Files'}</a></li>
                  <li><a href="#faq" className="text-blue-300 hover:text-blue-200 transition-colors">{isZh ? '常见问题' : 'Frequently Asked Questions'}</a></li>
                </ul>
              </div>
            </div>
          </ContentGlassCard>

          {/* Introduction Section */}
          <section id="introduction" className="space-y-6">
            <h2 className="text-3xl font-bold tracking-tight text-white">
              {isZh ? '项目介绍与理念' : 'Project Introduction & Philosophy'}
            </h2>
            
            <ContentGlassCard>
              <div className="prose max-w-none text-white/80 space-y-6">
                <p>
                  {isZh 
                    ? 'QC（量化化学）是一个强大的自动化框架，旨在简化计算化学和材料科学工作流程。基于"约定优于配置"的理念，QC 降低了管理大规模量化化学计算的复杂性。'
                    : 'QC (Quantum Chemistry) is a powerful automation framework designed to streamline computational chemistry and materials science workflows. Built with the philosophy of "convention over configuration", QC reduces the complexity of managing large-scale quantum chemistry calculations.'
                  }
                </p>
                
                <div>
                  <h3 className="text-xl font-semibold text-white mb-4">
                    {isZh ? '核心原则' : 'Core Principles'}
                  </h3>
                  <ul className="space-y-2">
                    <li><strong className="text-blue-300">{isZh ? '可重现性' : 'Reproducibility'}:</strong> {isZh ? '所有计算都有完整的来源跟踪' : 'All calculations are tracked with complete provenance'}</li>
                    <li><strong className="text-green-300">{isZh ? '可扩展性' : 'Scalability'}:</strong> {isZh ? '从单分子到高通量筛选' : 'From single molecules to high-throughput screening'}</li>
                    <li><strong className="text-purple-300">{isZh ? '模块化' : 'Modularity'}:</strong> {isZh ? '可扩展的后端和分析模块' : 'Extensible backend and analysis modules'}</li>
                    <li><strong className="text-orange-300">{isZh ? '健壮性' : 'Robustness'}:</strong> {isZh ? '自动错误检测和恢复机制' : 'Automatic error detection and recovery mechanisms'}</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-white mb-4">
                    {isZh ? '支持的软件' : 'Supported Software'}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="outline" className="bg-blue-500/20 border-blue-400/30 text-blue-300">ORCA</Badge>
                    <Badge variant="outline" className="bg-green-500/20 border-green-400/30 text-green-300">VASP</Badge>
                    <Badge variant="outline" className="bg-purple-500/20 border-purple-400/30 text-purple-300">Gaussian</Badge>
                    <Badge variant="outline" className="bg-orange-500/20 border-orange-400/30 text-orange-300">Q-Chem</Badge>
                    <Badge variant="outline" className="bg-cyan-500/20 border-cyan-400/30 text-cyan-300">MOLPRO</Badge>
                    <Badge variant="outline" className="bg-yellow-500/20 border-yellow-400/30 text-yellow-300">CP2K</Badge>
                  </div>
                </div>
              </div>
            </ContentGlassCard>
          </section>

          {/* Directory Structure */}
          <section id="structure" className="space-y-6">
            <h2 className="text-3xl font-bold tracking-tight text-white">
              {isZh ? '目录与文件规范' : 'Directory & File Conventions'}
            </h2>
            
            <ContentGlassCard>
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold mb-4 text-white">
                    {isZh ? '标准项目结构' : 'Standard Project Structure'}
                  </h3>
                  <div className="bg-black/30 p-4 rounded-lg font-mono text-sm text-green-300 border border-white/10">
                    <div>project_root/</div>
                    <div className="ml-4">├── master.sh          <span className="text-white/50"># {isZh ? '主执行脚本' : 'Main execution script'}</span></div>
                    <div className="ml-4">├── config.toml        <span className="text-white/50"># {isZh ? '配置文件' : 'Configuration file'}</span></div>
                    <div className="ml-4">├── structures/        <span className="text-white/50"># {isZh ? '输入分子结构' : 'Input molecular structures'}</span></div>
                    <div className="ml-4">├── calculations/      <span className="text-white/50"># {isZh ? '计算输出' : 'Calculation outputs'}</span></div>
                    <div className="ml-4">├── analysis/          <span className="text-white/50"># {isZh ? '分析结果' : 'Analysis results'}</span></div>
                    <div className="ml-4">├── logs/             <span className="text-white/50"># {isZh ? '执行日志' : 'Execution logs'}</span></div>
                    <div className="ml-4">└── modules/          <span className="text-white/50"># {isZh ? '自定义模块' : 'Custom modules'}</span></div>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold mb-4 text-white">
                    {isZh ? '关键文件' : 'Key Files'}
                  </h3>
                  <ul className="space-y-2 text-white/80">
                    <li><strong className="text-blue-300">master.sh:</strong> {isZh ? '所有计算的入口点' : 'Entry point for all calculations'}</li>
                    <li><strong className="text-green-300">config.toml:</strong> {isZh ? '包含作业组和设置的中央配置' : 'Central configuration with job groups and settings'}</li>
                    <li><strong className="text-purple-300">structures/:</strong> {isZh ? 'XYZ、MOL或其他格式的分子几何' : 'Molecular geometries in XYZ, MOL, or other formats'}</li>
                    <li><strong className="text-orange-300">analysis/:</strong> {isZh ? '后处理结果和可视化' : 'Post-processing results and visualizations'}</li>
                  </ul>
                </div>
              </div>
            </ContentGlassCard>
          </section>

          {/* Quick Start */}
          <section id="quickstart" className="space-y-6">
            <h2 className="text-3xl font-bold tracking-tight text-white">
              {isZh ? '快速开始指南' : 'Quick Start Guide'}
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <ContentGlassCard>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <Download className="h-6 w-6 text-blue-400" />
                    <h3 className="text-lg font-semibold text-white">
                      {isZh ? '1. 安装' : '1. Installation'}
                    </h3>
                  </div>
                  <div className="bg-black/30 p-3 rounded-lg font-mono text-sm text-green-300 border border-white/10">
                    <div># {isZh ? '下载并安装 QC' : 'Download and install QC'}</div>
                    <div>wget https://releases.qc.org/latest</div>
                    <div>tar -xzf qc-latest.tar.gz</div>
                    <div>cd qc && ./install.sh</div>
                  </div>
                  <p className="text-sm text-white/60">
                    {isZh ? '下载最新的 QC 框架并设置您的环境' : 'Downloads the latest QC framework and sets up your environment'}
                  </p>
                </div>
              </ContentGlassCard>

              <ContentGlassCard>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <Settings className="h-6 w-6 text-green-400" />
                    <h3 className="text-lg font-semibold text-white">
                      {isZh ? '2. 配置' : '2. Configuration'}
                    </h3>
                  </div>
                  <div className="bg-black/30 p-3 rounded-lg font-mono text-sm text-green-300 border border-white/10">
                    <div># {isZh ? '创建项目目录' : 'Create project directory'}</div>
                    <div>qc init my_project</div>
                    <div>cd my_project</div>
                    <div># {isZh ? '编辑 config.toml' : 'Edit config.toml'}</div>
                    <div>nano config.toml</div>
                  </div>
                  <p className="text-sm text-white/60">
                    {isZh ? '使用默认配置模板初始化新项目' : 'Initialize a new project with default configuration templates'}
                  </p>
                </div>
              </ContentGlassCard>

              <ContentGlassCard>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <Play className="h-6 w-6 text-purple-400" />
                    <h3 className="text-lg font-semibold text-white">
                      {isZh ? '3. 运行计算' : '3. Run Calculations'}
                    </h3>
                  </div>
                  <div className="bg-black/30 p-3 rounded-lg font-mono text-sm text-green-300 border border-white/10">
                    <div># {isZh ? '复制结构到 structures/' : 'Copy structures to structures/'}</div>
                    <div>cp *.xyz structures/</div>
                    <div># {isZh ? '运行计算' : 'Run calculations'}</div>
                    <div>./master.sh</div>
                  </div>
                  <p className="text-sm text-white/60">
                    {isZh ? '执行您的计算工作流程并自动监控' : 'Execute your computational workflow with automatic monitoring'}
                  </p>
                </div>
              </ContentGlassCard>
            </div>
          </section>

          {/* Next Steps */}
          <ContentGlassCard>
            <div className="text-center space-y-6">
              <h2 className="text-2xl font-bold text-white">
                {isZh ? '准备开始了吗？' : 'Ready to Get Started?'}
              </h2>
              <p className="text-white/70">
                {isZh 
                  ? '下载 QC 并探索我们的模块生态系统，为您的计算工作流程增添动力。'
                  : 'Download QC and explore our module ecosystem to supercharge your computational workflows.'
                }
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href={`/${locale}/download`}>
                  <Button 
                    size="lg"
                    className="bg-blue-500 hover:bg-blue-600 text-white border-0 glow-blue"
                  >
                    <Download className="mr-2 h-5 w-5" />
                    {isZh ? '下载 QC' : 'Download QC'}
                  </Button>
                </Link>
                <Link href={`/${locale}/modules/backends`}>
                  <Button 
                    variant="outline" 
                    size="lg"
                    className="border-white/20 bg-white/5 hover:bg-white/10 text-white"
                  >
                    <Terminal className="mr-2 h-5 w-5" />
                    {isZh ? '浏览模块' : 'Browse Modules'}
                  </Button>
                </Link>
              </div>
            </div>
          </ContentGlassCard>
        </div>
      </div>
    </PageBackground>
  )
}
