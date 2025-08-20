import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { formatDate, formatFileSize } from '@/lib/utils'
import { Download, CheckCircle, Calendar, FileText, Search, Filter } from 'lucide-react'

async function getReleases() {
  try {
    const response = await fetch(`${process.env.NEXTAUTH_URL || 'http://localhost:3000'}/api/releases?pageSize=50`, {
      cache: 'no-store'
    })
    if (response.ok) {
      const data = await response.json()
      return data.releases || []
    }
  } catch (error) {
    console.error('Failed to fetch releases:', error)
  }
  return []
}

export default async function DownloadPage() {
  const releases = await getReleases()
  const latestStable = releases.find((r: any) => r.channel === 'STABLE')
  const latestPre = releases.find((r: any) => r.channel === 'PRE')
  
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold tracking-tight">Download QC</h1>
          <p className="text-xl text-muted-foreground">
            Get the latest version of the QC framework and start automating your quantum chemistry workflows
          </p>
        </div>

        {/* Latest Releases */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Stable Release */}
          {latestStable && (
            <Card className="border-primary/20">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center space-x-2">
                      <CheckCircle className="h-5 w-5 text-green-500" />
                      <span>Latest Stable</span>
                    </CardTitle>
                    <CardDescription>Recommended for production use</CardDescription>
                  </div>
                  <Badge variant="default">v{latestStable.version}</Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                  <Calendar className="h-4 w-4" />
                  <span>Released {formatDate(latestStable.date)}</span>
                </div>
                
                {latestStable.artifacts && latestStable.artifacts.length > 0 && (
                  <div className="space-y-2">
                    {latestStable.artifacts.map((artifact: any, index: number) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                        <div className="space-y-1">
                          <div className="font-medium text-sm">{artifact.name}</div>
                          <div className="text-xs text-muted-foreground">
                            {formatFileSize(artifact.size)} • SHA256: {artifact.sha256.slice(0, 8)}...
                          </div>
                        </div>
                        <Button size="sm" asChild>
                          <a href={artifact.url} download>
                            <Download className="h-4 w-4 mr-2" />
                            Download
                          </a>
                        </Button>
                      </div>
                    ))}
                  </div>
                )}

                {latestStable.changelogMd && (
                  <details className="mt-4">
                    <summary className="cursor-pointer text-sm font-medium hover:text-primary">
                      View Changelog
                    </summary>
                    <div className="mt-2 text-sm prose prose-sm max-w-none">
                      {latestStable.changelogMd.split('\n').slice(0, 10).join('\n')}
                      {latestStable.changelogMd.split('\n').length > 10 && '...'}
                    </div>
                  </details>
                )}
              </CardContent>
            </Card>
          )}

          {/* Pre-release */}
          {latestPre && (
            <Card className="border-orange-200">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center space-x-2">
                      <FileText className="h-5 w-5 text-orange-500" />
                      <span>Latest Pre-release</span>
                    </CardTitle>
                    <CardDescription>Beta features for early adopters</CardDescription>
                  </div>
                  <Badge variant="secondary">v{latestPre.version}</Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                  <Calendar className="h-4 w-4" />
                  <span>Released {formatDate(latestPre.date)}</span>
                </div>
                
                <div className="bg-orange-50 border border-orange-200 rounded-lg p-3">
                  <p className="text-sm text-orange-800">
                    ⚠️ Pre-release versions may contain experimental features and should not be used in production.
                  </p>
                </div>

                {latestPre.artifacts && latestPre.artifacts.length > 0 && (
                  <div className="space-y-2">
                    {latestPre.artifacts.map((artifact: any, index: number) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                        <div className="space-y-1">
                          <div className="font-medium text-sm">{artifact.name}</div>
                          <div className="text-xs text-muted-foreground">
                            {formatFileSize(artifact.size)} • SHA256: {artifact.sha256.slice(0, 8)}...
                          </div>
                        </div>
                        <Button size="sm" variant="outline" asChild>
                          <a href={artifact.url} download>
                            <Download className="h-4 w-4 mr-2" />
                            Download
                          </a>
                        </Button>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          )}
        </div>

        {/* Installation Instructions */}
        <Card>
          <CardHeader>
            <CardTitle>Installation Instructions</CardTitle>
            <CardDescription>Quick setup guide for QC framework</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-2">
                <h3 className="font-medium">1. Download & Extract</h3>
                <div className="bg-muted p-3 rounded-lg font-mono text-sm">
                  <div>wget [download_url]</div>
                  <div>tar -xzf qc-*.tar.gz</div>
                  <div>cd qc-*</div>
                </div>
              </div>
              
              <div className="space-y-2">
                <h3 className="font-medium">2. Install Dependencies</h3>
                <div className="bg-muted p-3 rounded-lg font-mono text-sm">
                  <div>./install.sh</div>
                  <div># or</div>
                  <div>pip install -r requirements.txt</div>
                </div>
              </div>
              
              <div className="space-y-2">
                <h3 className="font-medium">3. Verify Installation</h3>
                <div className="bg-muted p-3 rounded-lg font-mono text-sm">
                  <div>qc --version</div>
                  <div>qc test</div>
                  <div>qc init my_project</div>
                </div>
              </div>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h4 className="font-medium text-blue-900 mb-2">System Requirements</h4>
              <ul className="text-sm text-blue-800 space-y-1">
                <li>• Python 3.9 or higher</li>
                <li>• Linux, macOS, or WSL2 on Windows</li>
                <li>• At least 4GB RAM (8GB+ recommended)</li>
                <li>• Quantum chemistry software (ORCA, VASP, etc.)</li>
              </ul>
            </div>
          </CardContent>
        </Card>

        {/* Version History */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Version History</CardTitle>
              <CardDescription>Complete release timeline</CardDescription>
            </div>
            <div className="flex items-center space-x-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input 
                  placeholder="Search versions..." 
                  className="pl-9 w-64"
                />
              </div>
              <Button variant="outline" size="sm">
                <Filter className="h-4 w-4 mr-2" />
                Filter
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            {releases.length > 0 ? (
              <div className="space-y-4">
                {releases.map((release: any) => (
                  <div key={release.id} className="border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-3">
                        <h3 className="font-semibold">v{release.version}</h3>
                        <Badge variant={release.channel === 'STABLE' ? 'default' : 'secondary'}>
                          {release.channel.toLowerCase()}
                        </Badge>
                        <span className="text-sm text-muted-foreground">
                          {formatDate(release.date)}
                        </span>
                      </div>
                      {release.artifacts && release.artifacts.length > 0 && (
                        <div className="flex items-center space-x-2">
                          {release.artifacts.map((artifact: any, index: number) => (
                            <Button key={index} size="sm" variant="outline" asChild>
                              <a href={artifact.url} download>
                                <Download className="h-4 w-4 mr-2" />
                                {artifact.name.includes('linux') ? 'Linux' : 'Source'}
                              </a>
                            </Button>
                          ))}
                        </div>
                      )}
                    </div>
                    
                    {release.changelogMd && (
                      <details>
                        <summary className="cursor-pointer text-sm text-primary hover:underline">
                          Show changelog
                        </summary>
                        <div className="mt-2 text-sm prose prose-sm max-w-none bg-muted/50 p-3 rounded">
                          <pre className="whitespace-pre-wrap font-sans">
                            {release.changelogMd.split('\n').slice(0, 15).join('\n')}
                            {release.changelogMd.split('\n').length > 15 && '\n...'}
                          </pre>
                        </div>
                      </details>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <p className="text-muted-foreground">No releases available yet.</p>
                <p className="text-sm text-muted-foreground mt-2">
                  Check back soon for the latest QC framework releases.
                </p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Help Section */}
        <Card>
          <CardHeader>
            <CardTitle>Need Help?</CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center space-y-2">
              <FileText className="h-8 w-8 mx-auto text-muted-foreground" />
              <h3 className="font-medium">Documentation</h3>
              <p className="text-sm text-muted-foreground">Read our comprehensive guides</p>
              <Button variant="outline" size="sm" asChild>
                <a href="/intro">View Docs</a>
              </Button>
            </div>
            
            <div className="text-center space-y-2">
              <CheckCircle className="h-8 w-8 mx-auto text-muted-foreground" />
              <h3 className="font-medium">Getting Started</h3>
              <p className="text-sm text-muted-foreground">Quick start tutorial</p>
              <Button variant="outline" size="sm" asChild>
                <a href="/intro#quickstart">Quick Start</a>
              </Button>
            </div>
            
            <div className="text-center space-y-2">
              <Download className="h-8 w-8 mx-auto text-muted-foreground" />
              <h3 className="font-medium">Support</h3>
              <p className="text-sm text-muted-foreground">Get help from the community</p>
              <Button variant="outline" size="sm" asChild>
                <a href="/contact">Contact Us</a>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
