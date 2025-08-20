import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { FileText, Terminal, Settings, Play, HelpCircle, Download } from 'lucide-react'

export default function IntroPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold tracking-tight">QC 快速入门指南</h1>
          <p className="text-xl text-muted-foreground">
            量化化学自动化的完整使用指南
          </p>
        </div>

        {/* Table of Contents */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <FileText className="h-5 w-5" />
              <span>Table of Contents</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <ul className="space-y-2">
                <li><a href="#introduction" className="text-primary hover:underline">Project Introduction & Philosophy</a></li>
                <li><a href="#structure" className="text-primary hover:underline">Directory & File Conventions</a></li>
                <li><a href="#quickstart" className="text-primary hover:underline">Quick Start Guide</a></li>
              </ul>
              <ul className="space-y-2">
                <li><a href="#parallel" className="text-primary hover:underline">Parallel Execution</a></li>
                <li><a href="#config" className="text-primary hover:underline">Configuration Files</a></li>
                <li><a href="#faq" className="text-primary hover:underline">Frequently Asked Questions</a></li>
              </ul>
            </div>
          </CardContent>
        </Card>

        {/* Introduction Section */}
        <section id="introduction" className="space-y-6">
          <h2 className="text-3xl font-bold tracking-tight">Project Introduction & Philosophy</h2>
          
          <Card>
            <CardContent className="prose max-w-none pt-6">
              <p>
                QC (Quantum Chemistry) is a powerful automation framework designed to streamline 
                computational chemistry and materials science workflows. Built with the philosophy 
                of "convention over configuration", QC reduces the complexity of managing large-scale 
                quantum chemistry calculations.
              </p>
              
              <h3 className="text-xl font-semibold mt-6 mb-3">Core Principles</h3>
              <ul className="space-y-2">
                <li><strong>Reproducibility:</strong> All calculations are tracked with complete provenance</li>
                <li><strong>Scalability:</strong> From single molecules to high-throughput screening</li>
                <li><strong>Modularity:</strong> Extensible backend and analysis modules</li>
                <li><strong>Robustness:</strong> Automatic error detection and recovery mechanisms</li>
              </ul>

              <h3 className="text-xl font-semibold mt-6 mb-3">Supported Software</h3>
              <div className="flex flex-wrap gap-2">
                <Badge variant="outline">ORCA</Badge>
                <Badge variant="outline">VASP</Badge>
                <Badge variant="outline">Gaussian</Badge>
                <Badge variant="outline">Q-Chem</Badge>
                <Badge variant="outline">MOLPRO</Badge>
                <Badge variant="outline">CP2K</Badge>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Directory Structure */}
        <section id="structure" className="space-y-6">
          <h2 className="text-3xl font-bold tracking-tight">Directory & File Conventions</h2>
          
          <Card>
            <CardContent className="pt-6">
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold mb-2">Standard Project Structure</h3>
                  <div className="bg-muted p-4 rounded-lg font-mono text-sm">
                    <div>project_root/</div>
                    <div className="ml-4">├── master.sh          <span className="text-muted-foreground"># Main execution script</span></div>
                    <div className="ml-4">├── config.toml        <span className="text-muted-foreground"># Configuration file</span></div>
                    <div className="ml-4">├── structures/        <span className="text-muted-foreground"># Input molecular structures</span></div>
                    <div className="ml-4">├── calculations/      <span className="text-muted-foreground"># Calculation outputs</span></div>
                    <div className="ml-4">├── analysis/          <span className="text-muted-foreground"># Analysis results</span></div>
                    <div className="ml-4">├── logs/             <span className="text-muted-foreground"># Execution logs</span></div>
                    <div className="ml-4">└── modules/          <span className="text-muted-foreground"># Custom modules</span></div>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold mb-2">Key Files</h3>
                  <ul className="space-y-2">
                    <li><strong>master.sh:</strong> Entry point for all calculations</li>
                    <li><strong>config.toml:</strong> Central configuration with job groups and settings</li>
                    <li><strong>structures/:</strong> Molecular geometries in XYZ, MOL, or other formats</li>
                    <li><strong>analysis/:</strong> Post-processing results and visualizations</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Quick Start */}
        <section id="quickstart" className="space-y-6">
          <h2 className="text-3xl font-bold tracking-tight">Quick Start Guide</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Download className="h-5 w-5" />
                  <span>1. Installation</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="bg-muted p-3 rounded-lg font-mono text-sm">
                  <div># Download and install QC</div>
                  <div>wget https://releases.qc.org/latest</div>
                  <div>tar -xzf qc-latest.tar.gz</div>
                  <div>cd qc && ./install.sh</div>
                </div>
                <p className="text-sm text-muted-foreground">
                  Downloads the latest QC framework and sets up your environment
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Settings className="h-5 w-5" />
                  <span>2. Configuration</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="bg-muted p-3 rounded-lg font-mono text-sm">
                  <div># Create project directory</div>
                  <div>qc init my_project</div>
                  <div>cd my_project</div>
                  <div># Edit config.toml</div>
                  <div>nano config.toml</div>
                </div>
                <p className="text-sm text-muted-foreground">
                  Initialize a new project with default configuration templates
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Play className="h-5 w-5" />
                  <span>3. Run Calculations</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="bg-muted p-3 rounded-lg font-mono text-sm">
                  <div># Copy structures to structures/</div>
                  <div>cp *.xyz structures/</div>
                  <div># Run calculations</div>
                  <div>./master.sh</div>
                </div>
                <p className="text-sm text-muted-foreground">
                  Execute your computational workflow with automatic monitoring
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Configuration Example */}
        <section id="config" className="space-y-6">
          <h2 className="text-3xl font-bold tracking-tight">Configuration Example</h2>
          
          <Card>
            <CardHeader>
              <CardTitle>Sample config.toml</CardTitle>
              <CardDescription>Basic configuration for ORCA DFT calculations</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="bg-muted p-4 rounded-lg font-mono text-sm overflow-x-auto">
                <pre>{`[project]
name = "benzene_optimization"
description = "DFT optimization of benzene derivatives"

[execution]
backend = "orca-classic"
parallel_jobs = 4
max_retries = 2
timeout = "2h"

[backend.orca]
executable = "/opt/orca/orca"
method = "B3LYP"
basis_set = "def2-TZVP"
memory = "4GB"
nproc = 8

[groups.optimization]
template = "opt_freq.inp"
structures = ["benzene.xyz", "toluene.xyz", "phenol.xyz"]

[groups.single_point]
template = "sp_high.inp"
method = "wB97X-D3"
basis_set = "def2-QZVP"
depends_on = ["optimization"]

[analysis]
modules = ["molden-analyzer", "nbo-analysis"]
generate_plots = true
output_format = ["json", "csv"]`}</pre>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Parallel Execution */}
        <section id="parallel" className="space-y-6">
          <h2 className="text-3xl font-bold tracking-tight">Parallel Execution</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Environment Variables</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="bg-muted p-3 rounded-lg font-mono text-sm">
                    <div>export TOTAL_CORE=32</div>
                    <div>export NCORE_PER_STRUCT=8</div>
                    <div>export DRY_RUN=1  # Test mode</div>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Control resource allocation and execution mode
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Execution Commands</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="bg-muted p-3 rounded-lg font-mono text-sm">
                    <div># Parallel execution</div>
                    <div>NCORE_PER_STRUCT=4 ./master.sh</div>
                    <div># Dry run check</div>
                    <div>DRY_RUN=1 ./master.sh</div>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Run calculations with specified parallelization
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="space-y-6">
          <h2 className="text-3xl font-bold tracking-tight">Frequently Asked Questions</h2>
          
          <div className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <HelpCircle className="h-5 w-5" />
                  <span>How do I handle too many log files?</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="mb-4">
                  QC generates detailed logs for debugging, but they can accumulate quickly. Use log rotation:
                </p>
                <div className="bg-muted p-3 rounded-lg font-mono text-sm">
                  <div># Clean old logs (keep last 7 days)</div>
                  <div>qc clean --logs --days 7</div>
                  <div># Archive completed job logs</div>
                  <div>qc archive --completed</div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <HelpCircle className="h-5 w-5" />
                  <span>How do I stop runaway calculations?</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="mb-4">
                  Emergency stop mechanisms are built into QC:
                </p>
                <div className="bg-muted p-3 rounded-lg font-mono text-sm">
                  <div># Graceful shutdown</div>
                  <div>qc stop --graceful</div>
                  <div># Force kill all QC processes</div>
                  <div>qc stop --force</div>
                  <div># Kill specific job group</div>
                  <div>qc stop --group optimization</div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <HelpCircle className="h-5 w-5" />
                  <span>How do I monitor core usage?</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="mb-4">
                  QC provides real-time monitoring tools:
                </p>
                <div className="bg-muted p-3 rounded-lg font-mono text-sm">
                  <div># Real-time job status</div>
                  <div>qc status --watch</div>
                  <div># Resource usage dashboard</div>
                  <div>qc monitor --cores --memory</div>
                  <div># Job queue and progress</div>
                  <div>qc queue --details</div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Next Steps */}
        <section className="bg-muted/50 rounded-lg p-8">
          <div className="text-center space-y-4">
            <h2 className="text-2xl font-bold">Ready to Get Started?</h2>
            <p className="text-muted-foreground">
              Download QC and explore our module ecosystem to supercharge your computational workflows.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/download">
                <Button size="lg">
                  <Download className="mr-2 h-5 w-5" />
                  Download QC
                </Button>
              </Link>
              <Link href="/modules/backends">
                <Button variant="outline" size="lg">
                  <Terminal className="mr-2 h-5 w-5" />
                  Browse Modules
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
