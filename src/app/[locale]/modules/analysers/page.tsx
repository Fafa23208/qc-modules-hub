'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { ContentGlassCard } from '@/components/ui/glass-card'
import { ModuleCard } from '@/components/modules/module-card'
import { PageBackground } from '@/components/common/PageBackground'
import { useTranslations } from 'next-intl'
import { Search, Filter, SortAsc, SortDesc, Loader2 } from 'lucide-react'

interface Module {
  id: string
  name: string
  slug: string
  kind: 'BACKEND' | 'ANALYSER'
  shortDesc: string | null
  tags: string[]
  language: string | null
  supportedEngines: string[]
  totalDownloads: number
  avgRating: number
  owner: {
    id: string
    displayName: string | null
    email: string
  }
  versions: Array<{
    version: string
    publishedAt: Date | null
  }>
  _count: {
    reviews: number
  }
}

interface SearchFilters {
  query: string
  language: string
  engine: string
  tags: string
  sort: string
  order: string
}

export default function AnalysersPage({ params: { locale } }: { params: { locale: string } }) {
  const t = useTranslations('modules')
  const [modules, setModules] = useState<Module[]>([])
  const [loading, setLoading] = useState(true)
  const [pagination, setPagination] = useState({
    page: 1,
    pageSize: 20,
    totalCount: 0,
    totalPages: 0,
  })
  const [filters, setFilters] = useState<SearchFilters>({
    query: '',
    language: '',
    engine: '',
    tags: '',
    sort: 'downloads',
    order: 'desc',
  })

  const isZh = locale === 'zh'
  const languages = ['Python', 'C++', 'Shell', 'JavaScript', 'R']
  const engines = ['ORCA', 'VASP', 'Gaussian', 'Q-Chem', 'MOLPRO', 'CP2K']
  const sortOptions = [
    { value: 'downloads', label: isZh ? '下载量' : 'Downloads' },
    { value: 'rating', label: isZh ? '评分' : 'Rating' },
    { value: 'updated', label: isZh ? '更新时间' : 'Updated' },
    { value: 'name', label: isZh ? '名称' : 'Name' },
  ]

  useEffect(() => {
    fetchModules()
  }, [filters, pagination.page])

  const fetchModules = async () => {
    setLoading(true)
    try {
      const params = new URLSearchParams({
        kind: 'analyser',
        page: pagination.page.toString(),
        pageSize: pagination.pageSize.toString(),
        sort: filters.sort,
        order: filters.order,
      })

      if (filters.query) params.append('query', filters.query)
      if (filters.language) params.append('language', filters.language)
      if (filters.engine) params.append('engine', filters.engine)
      if (filters.tags) params.append('tags', filters.tags)

      const response = await fetch(`/api/modules?${params}`)
      if (response.ok) {
        const data = await response.json()
        setModules(data.modules || [])
        setPagination(prev => ({
          ...prev,
          totalCount: data.pagination.totalCount,
          totalPages: data.pagination.totalPages,
        }))
      }
    } catch (error) {
      console.error('Failed to fetch modules:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleFilterChange = (key: keyof SearchFilters, value: string) => {
    setFilters(prev => ({ ...prev, [key]: value }))
    setPagination(prev => ({ ...prev, page: 1 }))
  }

  const toggleSortOrder = () => {
    setFilters(prev => ({
      ...prev,
      order: prev.order === 'desc' ? 'asc' : 'desc'
    }))
  }

  const handlePageChange = (newPage: number) => {
    setPagination(prev => ({ ...prev, page: newPage }))
  }

  return (
    <PageBackground>
      <div className="py-16">
        <div className="container mx-auto px-4">
          <div className="space-y-12">
          {/* Header */}
          <div className="text-center space-y-6 animate-fade-in">
            <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-white">
              {isZh ? '分析器模块' : 'Analyser Modules'}
            </h1>
            <p className="text-xl md:text-2xl text-white/80 max-w-3xl mx-auto">
              {isZh 
                ? '发现并下载用于分子轨道、密度图和性质计算的分析工具' 
                : 'Discover and download analysis tools for molecular orbitals, density maps, and property calculations'
              }
            </p>
          </div>

          {/* Search and Filters */}
          <ContentGlassCard>
            <div className="space-y-6">
              <div className="flex items-center space-x-3">
                <Filter className="h-6 w-6 text-green-400" />
                <h2 className="text-xl font-semibold text-white">
                  {isZh ? '搜索与筛选' : 'Search & Filter'}
                </h2>
              </div>

              {/* Search Bar */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-white/50" />
                <Input
                  placeholder={isZh ? '按名称、描述或标签搜索模块...' : 'Search modules by name, description, or tags...'}
                  value={filters.query}
                  onChange={(e) => handleFilterChange('query', e.target.value)}
                  className="pl-9 bg-white/10 border-white/20 text-white placeholder:text-white/50"
                />
              </div>

              {/* Filter Row */}
              <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                {/* Language Filter */}
                <div>
                  <label className="text-sm font-medium mb-2 block text-white">
                    {isZh ? '编程语言' : 'Language'}
                  </label>
                  <select
                    value={filters.language}
                    onChange={(e) => handleFilterChange('language', e.target.value)}
                    className="w-full h-10 px-3 rounded-md border border-white/20 bg-white/10 text-white text-sm"
                  >
                    <option value="">{isZh ? '所有语言' : 'All Languages'}</option>
                    {languages.map(lang => (
                      <option key={lang} value={lang} className="bg-dark-300 text-white">{lang}</option>
                    ))}
                  </select>
                </div>

                {/* Engine Filter */}
                <div>
                  <label className="text-sm font-medium mb-2 block text-white">
                    {isZh ? '计算引擎' : 'Engine'}
                  </label>
                  <select
                    value={filters.engine}
                    onChange={(e) => handleFilterChange('engine', e.target.value)}
                    className="w-full h-10 px-3 rounded-md border border-white/20 bg-white/10 text-white text-sm"
                  >
                    <option value="">{isZh ? '所有引擎' : 'All Engines'}</option>
                    {engines.map(engine => (
                      <option key={engine} value={engine} className="bg-dark-300 text-white">{engine}</option>
                    ))}
                  </select>
                </div>

                {/* Tags Filter */}
                <div>
                  <label className="text-sm font-medium mb-2 block text-white">
                    {isZh ? '标签' : 'Tags'}
                  </label>
                  <Input
                    placeholder={isZh ? '例如: dft,parallel' : 'e.g. dft,parallel'}
                    value={filters.tags}
                    onChange={(e) => handleFilterChange('tags', e.target.value)}
                    className="bg-white/10 border-white/20 text-white placeholder:text-white/50"
                  />
                </div>

                {/* Sort */}
                <div>
                  <label className="text-sm font-medium mb-2 block text-white">
                    {isZh ? '排序方式' : 'Sort By'}
                  </label>
                  <select
                    value={filters.sort}
                    onChange={(e) => handleFilterChange('sort', e.target.value)}
                    className="w-full h-10 px-3 rounded-md border border-white/20 bg-white/10 text-white text-sm"
                  >
                    {sortOptions.map(option => (
                      <option key={option.value} value={option.value} className="bg-dark-300 text-white">
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Sort Order */}
                <div>
                  <label className="text-sm font-medium mb-2 block text-white">
                    {isZh ? '排序顺序' : 'Order'}
                  </label>
                  <Button
                    variant="outline"
                    onClick={toggleSortOrder}
                    className="w-full border-white/20 bg-white/5 hover:bg-white/10 text-white"
                  >
                    {filters.order === 'desc' ? (
                      <>
                        <SortDesc className="h-4 w-4 mr-2" />
                        {isZh ? '降序' : 'Descending'}
                      </>
                    ) : (
                      <>
                        <SortAsc className="h-4 w-4 mr-2" />
                        {isZh ? '升序' : 'Ascending'}
                      </>
                    )}
                  </Button>
                </div>
              </div>
            </div>
          </ContentGlassCard>

          {/* Results */}
          <div className="space-y-6">
            {/* Results Header */}
            <div className="flex items-center justify-between">
              <div className="text-sm text-white/70">
                {loading ? (
                  isZh ? '加载中...' : 'Loading...'
                ) : (
                  isZh 
                    ? `显示 ${modules.length} / ${pagination.totalCount} 个分析器模块`
                    : `Showing ${modules.length} of ${pagination.totalCount} analysers`
                )}
              </div>
            </div>

            {/* Loading State */}
            {loading && (
              <div className="flex items-center justify-center py-16">
                <Loader2 className="h-8 w-8 animate-spin text-green-400" />
              </div>
            )}

            {/* Modules Grid */}
            {!loading && modules.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {modules.map((module) => (
                  <ModuleCard key={module.id} module={module} />
                ))}
              </div>
            )}

            {/* Empty State */}
            {!loading && modules.length === 0 && (
              <ContentGlassCard>
                <div className="py-16 text-center">
                  <div className="space-y-4">
                    <div className="text-white/70">
                      <Filter className="h-12 w-12 mx-auto mb-4 text-green-400" />
                      <h3 className="text-lg font-medium text-white">
                        {isZh ? '未找到分析器模块' : 'No analysers found'}
                      </h3>
                      <p>
                        {isZh ? '尝试调整搜索条件或筛选器' : 'Try adjusting your search criteria or filters'}
                      </p>
                    </div>
                    <Button
                      variant="outline"
                      onClick={() => {
                        setFilters({
                          query: '',
                          language: '',
                          engine: '',
                          tags: '',
                          sort: 'downloads',
                          order: 'desc',
                        })
                        setPagination(prev => ({ ...prev, page: 1 }))
                      }}
                      className="border-white/20 bg-white/5 hover:bg-white/10 text-white"
                    >
                      {isZh ? '清除筛选' : 'Clear Filters'}
                    </Button>
                  </div>
                </div>
              </ContentGlassCard>
            )}

            {/* Pagination */}
            {!loading && modules.length > 0 && pagination.totalPages > 1 && (
              <div className="flex items-center justify-center space-x-2">
                <Button
                  variant="outline"
                  disabled={pagination.page <= 1}
                  onClick={() => handlePageChange(pagination.page - 1)}
                  className="border-white/20 bg-white/5 hover:bg-white/10 text-white disabled:opacity-50"
                >
                  {isZh ? '上一页' : 'Previous'}
                </Button>
                
                <div className="flex items-center space-x-1">
                  {Array.from({ length: Math.min(pagination.totalPages, 5) }).map((_, i) => {
                    const page = i + 1
                    return (
                      <Button
                        key={page}
                        variant={pagination.page === page ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => handlePageChange(page)}
                        className={pagination.page === page 
                          ? 'bg-green-500 hover:bg-green-600 text-white' 
                          : 'border-white/20 bg-white/5 hover:bg-white/10 text-white'
                        }
                      >
                        {page}
                      </Button>
                    )
                  })}
                  {pagination.totalPages > 5 && (
                    <span className="px-2 text-white/50">...</span>
                  )}
                </div>

                <Button
                  variant="outline"
                  disabled={pagination.page >= pagination.totalPages}
                  onClick={() => handlePageChange(pagination.page + 1)}
                  className="border-white/20 bg-white/5 hover:bg-white/10 text-white disabled:opacity-50"
                >
                  {isZh ? '下一页' : 'Next'}
                </Button>
              </div>
            )}
          </div>
          </div>
        </div>
      </div>
    </PageBackground>
  )
}
