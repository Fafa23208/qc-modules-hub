import Link from 'next/link'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { ContentGlassCard } from '@/components/ui/glass-card'
import { formatDownloadCount, formatDate } from '@/lib/utils'
import { Download, Star, User, Calendar } from 'lucide-react'

interface ModuleCardProps {
  module: {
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
}

export function ModuleCard({ module }: ModuleCardProps) {
  const latestVersion = module.versions[0]

  return (
    <ContentGlassCard className="group hover:scale-105 transition-all duration-300">
      <div className="space-y-4">
        <div className="flex items-start justify-between">
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <Badge 
                variant="outline"
                className={module.kind === 'BACKEND' 
                  ? 'bg-blue-500/20 border-blue-400/30 text-blue-300' 
                  : 'bg-green-500/20 border-green-400/30 text-green-300'
                }
              >
                {module.kind.toLowerCase()}
              </Badge>
              {module.language && (
                <Badge variant="outline" className="bg-purple-500/20 border-purple-400/30 text-purple-300">
                  {module.language}
                </Badge>
              )}
            </div>
            <h3 className="text-xl font-semibold text-white">
              <Link 
                href={`/modules/${module.kind.toLowerCase()}s/${module.slug}`}
                className="hover:text-blue-300 transition-colors"
              >
                {module.name}
              </Link>
            </h3>
          </div>
          <div className="flex items-center space-x-1 text-sm text-yellow-300">
            <Star className="h-4 w-4" />
            <span>{module.avgRating.toFixed(1)}</span>
          </div>
        </div>
        
        <p className="text-white/70 line-clamp-2">
          {module.shortDesc || 'No description available'}
        </p>

        <div className="space-y-4">
          {/* Supported engines */}
          {module.supportedEngines.length > 0 && (
            <div className="flex flex-wrap gap-1">
              {module.supportedEngines.slice(0, 3).map((engine) => (
                <Badge key={engine} variant="outline" className="text-xs bg-orange-500/20 border-orange-400/30 text-orange-300">
                  {engine}
                </Badge>
              ))}
              {module.supportedEngines.length > 3 && (
                <Badge variant="outline" className="text-xs bg-orange-500/20 border-orange-400/30 text-orange-300">
                  +{module.supportedEngines.length - 3}
                </Badge>
              )}
            </div>
          )}

          {/* Tags */}
          {module.tags.length > 0 && (
            <div className="flex flex-wrap gap-1">
              {module.tags.slice(0, 3).map((tag) => (
                <Badge key={tag} variant="outline" className="text-xs bg-cyan-500/20 border-cyan-400/30 text-cyan-300">
                  {tag}
                </Badge>
              ))}
              {module.tags.length > 3 && (
                <Badge variant="outline" className="text-xs bg-cyan-500/20 border-cyan-400/30 text-cyan-300">
                  +{module.tags.length - 3}
                </Badge>
              )}
            </div>
          )}

          {/* Meta info */}
          <div className="flex items-center justify-between text-sm text-white/60">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-1">
                <Download className="h-4 w-4 text-blue-400" />
                <span>{formatDownloadCount(module.totalDownloads)}</span>
              </div>
              <div className="flex items-center space-x-1">
                <User className="h-4 w-4 text-green-400" />
                <span className="truncate max-w-20">{module.owner.displayName || module.owner.email}</span>
              </div>
            </div>
            {latestVersion && (
              <div className="flex items-center space-x-1">
                <Calendar className="h-4 w-4 text-purple-400" />
                <span>v{latestVersion.version}</span>
              </div>
            )}
          </div>

          {/* Action buttons */}
          <div className="flex items-center space-x-2 pt-4">
            <Button 
              asChild 
              size="sm" 
              className="flex-1 bg-blue-500 hover:bg-blue-600 text-white border-0"
            >
              <Link href={`/modules/${module.kind.toLowerCase()}s/${module.slug}`}>
                View Details
              </Link>
            </Button>
            {latestVersion && (
              <Button 
                asChild 
                variant="outline" 
                size="sm"
                className="flex-1 border-white/20 bg-white/5 hover:bg-white/10 text-white"
              >
                <Link href={`/api/modules/${module.slug}/download/${latestVersion.version}`}>
                  <Download className="h-4 w-4 mr-1" />
                  Download
                </Link>
              </Button>
            )}
          </div>
        </div>
      </div>
    </ContentGlassCard>
  )
}