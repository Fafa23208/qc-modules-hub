'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { ModuleCard } from '@/components/modules/module-card'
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

export default function AnalysersPage() {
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

  const languages = ['Python', 'C++', 'Shell', 'JavaScript', 'R']
  const engines = ['ORCA', 'VASP', 'Gaussian', 'Q-Chem', 'MOLPRO', 'CP2K']
  const sortOptions = [
    { value: 'downloads', label: 'Downloads' },
    { value: 'rating', label: 'Rating' },
    { value: 'updated', label: 'Updated' },
    { value: 'name', label: 'Name' },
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
    <div className="container mx-auto px-4 py-8">
      <div className="space-y-8">
        {/* Header */}
        <div className="space-y-4">
          <h1 className="text-4xl font-bold tracking-tight">Analyser Modules</h1>
          <p className="text-xl text-muted-foreground">
            Find powerful analysis tools for molecular orbitals, electron density, and property calculations
          </p>
        </div>

        {/* Search and Filters */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Filter className="h-5 w-5" />
              <span>Search & Filter</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Search Bar */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search analysers by name, description, or tags..."
                value={filters.query}
                onChange={(e) => handleFilterChange('query', e.target.value)}
                className="pl-9"
              />
            </div>

            {/* Filter Row */}
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              {/* Language Filter */}
              <div>
                <label className="text-sm font-medium mb-2 block">Language</label>
                <select
                  value={filters.language}
                  onChange={(e) => handleFilterChange('language', e.target.value)}
                  className="w-full h-10 px-3 rounded-md border border-input bg-background text-sm"
                >
                  <option value="">All Languages</option>
                  {languages.map(lang => (
                    <option key={lang} value={lang}>{lang}</option>
                  ))}
                </select>
              </div>

              {/* Compatible Engines Filter */}
              <div>
                <label className="text-sm font-medium mb-2 block">Compatible With</label>
                <select
                  value={filters.engine}
                  onChange={(e) => handleFilterChange('engine', e.target.value)}
                  className="w-full h-10 px-3 rounded-md border border-input bg-background text-sm"
                >
                  <option value="">All Engines</option>
                  {engines.map(engine => (
                    <option key={engine} value={engine}>{engine}</option>
                  ))}
                </select>
              </div>

              {/* Tags Filter */}
              <div>
                <label className="text-sm font-medium mb-2 block">Tags</label>
                <Input
                  placeholder="e.g. visualization,nbo"
                  value={filters.tags}
                  onChange={(e) => handleFilterChange('tags', e.target.value)}
                />
              </div>

              {/* Sort */}
              <div>
                <label className="text-sm font-medium mb-2 block">Sort By</label>
                <select
                  value={filters.sort}
                  onChange={(e) => handleFilterChange('sort', e.target.value)}
                  className="w-full h-10 px-3 rounded-md border border-input bg-background text-sm"
                >
                  {sortOptions.map(option => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Sort Order */}
              <div>
                <label className="text-sm font-medium mb-2 block">Order</label>
                <Button
                  variant="outline"
                  onClick={toggleSortOrder}
                  className="w-full"
                >
                  {filters.order === 'desc' ? (
                    <>
                      <SortDesc className="h-4 w-4 mr-2" />
                      Descending
                    </>
                  ) : (
                    <>
                      <SortAsc className="h-4 w-4 mr-2" />
                      Ascending
                    </>
                  )}
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Results */}
        <div className="space-y-4">
          {/* Results Header */}
          <div className="flex items-center justify-between">
            <div className="text-sm text-muted-foreground">
              {loading ? (
                'Loading...'
              ) : (
                `Showing ${modules.length} of ${pagination.totalCount} analysers`
              )}
            </div>
          </div>

          {/* Loading State */}
          {loading && (
            <div className="flex items-center justify-center py-16">
              <Loader2 className="h-8 w-8 animate-spin" />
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
            <Card>
              <CardContent className="py-16 text-center">
                <div className="space-y-4">
                  <div className="text-muted-foreground">
                    <Filter className="h-12 w-12 mx-auto mb-4" />
                    <h3 className="text-lg font-medium">No analysers found</h3>
                    <p>Try adjusting your search criteria or filters</p>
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
                  >
                    Clear Filters
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Pagination */}
          {!loading && modules.length > 0 && pagination.totalPages > 1 && (
            <div className="flex items-center justify-center space-x-2">
              <Button
                variant="outline"
                disabled={pagination.page <= 1}
                onClick={() => handlePageChange(pagination.page - 1)}
              >
                Previous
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
                    >
                      {page}
                    </Button>
                  )
                })}
                {pagination.totalPages > 5 && (
                  <span className="px-2 text-muted-foreground">...</span>
                )}
              </div>

              <Button
                variant="outline"
                disabled={pagination.page >= pagination.totalPages}
                onClick={() => handlePageChange(pagination.page + 1)}
              >
                Next
              </Button>
            </div>
          )}
        </div>

        {/* Featured Analysers Info */}
        <Card className="bg-muted/50">
          <CardHeader>
            <CardTitle>Popular Analysis Types</CardTitle>
            <CardDescription>
              Common categories of analysis modules available in our ecosystem
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <h3 className="font-medium">Molecular Orbitals</h3>
                <p className="text-sm text-muted-foreground">
                  Visualization and analysis of molecular orbitals, HOMO/LUMO gaps, and orbital contributions
                </p>
                <div className="flex flex-wrap gap-1">
                  <Badge variant="outline">molden</Badge>
                  <Badge variant="outline">visualization</Badge>
                </div>
              </div>
              
              <div className="space-y-2">
                <h3 className="font-medium">Population Analysis</h3>
                <p className="text-sm text-muted-foreground">
                  Mulliken, Löwdin, natural population analysis, and charge decomposition methods
                </p>
                <div className="flex flex-wrap gap-1">
                  <Badge variant="outline">nbo</Badge>
                  <Badge variant="outline">charges</Badge>
                </div>
              </div>
              
              <div className="space-y-2">
                <h3 className="font-medium">Property Calculation</h3>
                <p className="text-sm text-muted-foreground">
                  Thermodynamic properties, reaction energies, and spectroscopic parameter calculations
                </p>
                <div className="flex flex-wrap gap-1">
                  <Badge variant="outline">thermodynamics</Badge>
                  <Badge variant="outline">spectroscopy</Badge>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
