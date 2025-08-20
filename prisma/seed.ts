import { PrismaClient, Role, ModuleKind, ReleaseChannel } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('Starting database seed...')

  // Create admin user
  const adminPassword = await bcrypt.hash(process.env.ADMIN_PASSWORD || 'admin123', 12)
  const adminUser = await prisma.user.upsert({
    where: { email: process.env.ADMIN_EMAIL || 'admin@qc-modules.com' },
    update: {},
    create: {
      email: process.env.ADMIN_EMAIL || 'admin@qc-modules.com',
      passwordHash: adminPassword,
      displayName: 'Administrator',
      role: Role.ADMIN,
    },
  })

  console.log('Created admin user:', adminUser.email)

  // Create sample users
  const user1Password = await bcrypt.hash('user123', 12)
  const user1 = await prisma.user.upsert({
    where: { email: 'alice@example.com' },
    update: {},
    create: {
      email: 'alice@example.com',
      passwordHash: user1Password,
      displayName: 'Alice Chen',
      role: Role.CONTRIBUTOR,
    },
  })

  const user2Password = await bcrypt.hash('user123', 12)
  const user2 = await prisma.user.upsert({
    where: { email: 'bob@example.com' },
    update: {},
    create: {
      email: 'bob@example.com',
      passwordHash: user2Password,
      displayName: 'Bob Johnson',
      role: Role.CONTRIBUTOR,
    },
  })

  console.log('Created sample users')

  // Create sample releases
  const releases = [
    {
      version: '1.2.0',
      date: new Date('2024-01-15'),
      changelogMd: `# QC v1.2.0 Release Notes

## New Features
- Added parallel execution support with NCORE_PER_STRUCT
- Improved TOML configuration validation
- New error recovery mechanisms

## Bug Fixes
- Fixed memory leak in ORCA backend
- Resolved race condition in job scheduler

## Breaking Changes
- Config format updated, see migration guide`,
      artifacts: [
        {
          name: 'qc-1.2.0-linux-x64.tar.gz',
          url: 'https://github.com/qc/qc/releases/download/v1.2.0/qc-1.2.0-linux-x64.tar.gz',
          sha256: 'a1b2c3d4e5f6789012345678901234567890123456789012345678901234567890',
          size: 15728640
        },
        {
          name: 'qc-1.2.0-source.tar.gz',
          url: 'https://github.com/qc/qc/releases/download/v1.2.0/qc-1.2.0-source.tar.gz',
          sha256: 'b2c3d4e5f6789012345678901234567890123456789012345678901234567890a1',
          size: 8388608
        }
      ],
      channel: ReleaseChannel.STABLE,
    },
    {
      version: '1.1.5',
      date: new Date('2023-12-10'),
      changelogMd: `# QC v1.1.5 Release Notes

## Bug Fixes
- Fixed VASP backend integration
- Improved logging output formatting
- Enhanced dry-run mode accuracy`,
      artifacts: [
        {
          name: 'qc-1.1.5-linux-x64.tar.gz',
          url: 'https://github.com/qc/qc/releases/download/v1.1.5/qc-1.1.5-linux-x64.tar.gz',
          sha256: 'c3d4e5f6789012345678901234567890123456789012345678901234567890a1b2',
          size: 15500000
        }
      ],
      channel: ReleaseChannel.STABLE,
    },
    {
      version: '1.3.0-beta.1',
      date: new Date('2024-02-01'),
      changelogMd: `# QC v1.3.0-beta.1 Release Notes

## Experimental Features
- New Gaussian backend (experimental)
- Advanced dependency management
- Enhanced module loading system

⚠️ This is a pre-release version for testing purposes only.`,
      artifacts: [
        {
          name: 'qc-1.3.0-beta.1-linux-x64.tar.gz',
          url: 'https://github.com/qc/qc/releases/download/v1.3.0-beta.1/qc-1.3.0-beta.1-linux-x64.tar.gz',
          sha256: 'd4e5f6789012345678901234567890123456789012345678901234567890a1b2c3',
          size: 16777216
        }
      ],
      channel: ReleaseChannel.PRE,
    }
  ]

  for (const release of releases) {
    await prisma.release.upsert({
      where: { version: release.version },
      update: {},
      create: release,
    })
  }

  console.log('Created sample releases')

  // Create sample modules
  const orcaBackend = await prisma.module.upsert({
    where: { slug: 'orca-classic' },
    update: {},
    create: {
      kind: ModuleKind.BACKEND,
      name: 'ORCA Classic',
      slug: 'orca-classic',
      shortDesc: 'High-performance ORCA quantum chemistry backend with parallel execution and auto-retry capabilities.',
      readmeMd: `# ORCA Classic Backend

A robust and feature-rich backend for running ORCA quantum chemistry calculations through the QC framework.

## Features

- **Parallel Execution**: Supports multi-core calculations with automatic MAXCORE management
- **Auto-retry**: Intelligent retry mechanism for failed calculations
- **Memory Management**: Dynamic memory allocation based on system resources
- **Input Generation**: Automated input file generation from QC templates
- **Output Parsing**: Comprehensive result extraction and analysis

## Installation

\`\`\`bash
qc module install orca-classic
\`\`\`

## Configuration

Add to your \`config.toml\`:

\`\`\`toml
[backend]
name = "orca-classic"
executable = "/opt/orca/orca"
nproc = 8
memory = "8GB"

[backend.options]
maxcore = 1000
basis_set = "def2-TZVP"
method = "B3LYP"
\`\`\`

## Usage Example

\`\`\`bash
# Run single calculation
qc run --backend orca-classic structure.xyz

# Parallel execution
NCORE_PER_STRUCT=4 qc run --backend orca-classic *.xyz

# Dry run to check setup
DRY_RUN=1 qc run --backend orca-classic test.xyz
\`\`\`

## Supported Methods

- DFT: B3LYP, PBE0, M06-2X, ωB97X-D3
- Wavefunction: MP2, CCSD(T), DLPNO-CCSD(T)
- Semiempirical: PM3, AM1, PM6

## Requirements

- ORCA 5.0 or higher
- Python 3.9+
- QC framework 1.0+`,
      license: 'MIT',
      tags: ['quantum-chemistry', 'dft', 'orca', 'parallel'],
      language: 'Python',
      supportedEngines: ['ORCA'],
      minQcVersion: '1.0.0',
      ownerId: user1.id,
      totalDownloads: 1250,
      avgRating: 4.8,
      isPublic: true,
    },
  })

  // Create version for ORCA backend
  await prisma.moduleVersion.upsert({
    where: {
      moduleId_version: {
        moduleId: orcaBackend.id,
        version: '2.1.0'
      }
    },
    update: {},
    create: {
      moduleId: orcaBackend.id,
      version: '2.1.0',
      changelogMd: `## Changes in v2.1.0

### New Features
- Added support for ORCA 6.0
- Improved memory estimation algorithms
- New restart mechanism for failed jobs

### Bug Fixes
- Fixed output parsing for newer ORCA versions
- Resolved issue with basis set detection

### Breaking Changes
- Minimum QC version bumped to 1.0.0`,
      fileUrl: 'http://localhost:9000/qc-modules/orca-classic-2.1.0.tar.gz',
      fileSize: 2048576,
      sha256: 'e5f6789012345678901234567890123456789012345678901234567890a1b2c3d4',
      isApproved: true,
      reviewerId: adminUser.id,
      publishedAt: new Date('2024-01-20'),
    },
  })

  const moldenAnalyser = await prisma.module.upsert({
    where: { slug: 'molden-analyzer' },
    update: {},
    create: {
      kind: ModuleKind.ANALYSER,
      name: 'Molden Analyzer',
      slug: 'molden-analyzer',
      shortDesc: 'Advanced molecular orbital and electron density analysis from Molden files.',
      readmeMd: `# Molden Analyzer

A comprehensive toolkit for analyzing molecular orbitals, electron density, and other quantum chemical properties from Molden format files.

## Features

- **Orbital Analysis**: Visualize and analyze molecular orbitals
- **Density Mapping**: Generate electron density plots and isosurfaces
- **Population Analysis**: Mulliken, Löwdin, and natural population analysis
- **Bond Analysis**: Bond order calculation and visualization
- **Batch Processing**: Analyze multiple structures efficiently

## Installation

\`\`\`bash
qc module install molden-analyzer
\`\`\`

## Usage

\`\`\`bash
# Analyze single molden file
qc analyze --analyser molden-analyzer structure.molden

# Batch analysis
qc analyze --analyser molden-analyzer *.molden

# Generate orbital plots
qc analyze --analyser molden-analyzer --plot-orbitals structure.molden
\`\`\`

## Output

The analyzer generates:
- \`orbital_analysis.json\`: Orbital energies, symmetries, and coefficients
- \`density_analysis.json\`: Electron density statistics
- \`population_analysis.json\`: Atomic charges and populations
- \`plots/\`: Visualization files (PNG, PDF)

## Configuration Options

\`\`\`toml
[analyser.molden-analyzer]
plot_format = "png"
iso_value = 0.02
population_method = "mulliken"
include_core_orbitals = false
\`\`\``,
      license: 'BSD-3-Clause',
      tags: ['analysis', 'visualization', 'molden', 'orbitals'],
      language: 'Python',
      supportedEngines: ['ORCA', 'Gaussian', 'Molpro'],
      minQcVersion: '0.9.0',
      ownerId: user2.id,
      totalDownloads: 890,
      avgRating: 4.6,
      isPublic: true,
    },
  })

  await prisma.moduleVersion.upsert({
    where: {
      moduleId_version: {
        moduleId: moldenAnalyser.id,
        version: '1.5.2'
      }
    },
    update: {},
    create: {
      moduleId: moldenAnalyser.id,
      version: '1.5.2',
      changelogMd: `## Changes in v1.5.2

### New Features
- Added support for f-orbital visualization
- Improved batch processing performance
- New natural bond orbital analysis

### Improvements
- Better error handling for corrupted files
- Enhanced plot quality and customization options`,
      fileUrl: 'http://localhost:9000/qc-modules/molden-analyzer-1.5.2.tar.gz',
      fileSize: 1572864,
      sha256: 'f6789012345678901234567890123456789012345678901234567890a1b2c3d4e5',
      isApproved: true,
      reviewerId: adminUser.id,
      publishedAt: new Date('2024-01-15'),
    },
  })

  // Add more sample modules
  const vaspBackend = await prisma.module.upsert({
    where: { slug: 'vasp-pro' },
    update: {},
    create: {
      kind: ModuleKind.BACKEND,
      name: 'VASP Pro',
      slug: 'vasp-pro',
      shortDesc: 'Professional VASP backend with advanced k-point sampling and convergence optimization.',
      readmeMd: `# VASP Pro Backend

Professional-grade VASP backend optimized for materials science calculations.

## Key Features

- Intelligent k-point mesh generation
- Automatic convergence testing
- GPU acceleration support
- Advanced mixing algorithms
- Band structure and DOS calculation

## Supported Calculations

- Total energy calculations
- Geometry optimization
- Molecular dynamics
- Band structure calculations
- Density of states
- Phonon calculations`,
      license: 'MIT',
      tags: ['vasp', 'dft', 'materials', 'solid-state'],
      language: 'Python',
      supportedEngines: ['VASP'],
      minQcVersion: '1.1.0',
      ownerId: user1.id,
      totalDownloads: 567,
      avgRating: 4.5,
      isPublic: true,
    },
  })

  await prisma.moduleVersion.upsert({
    where: {
      moduleId_version: {
        moduleId: vaspBackend.id,
        version: '3.0.1'
      }
    },
    update: {},
    create: {
      moduleId: vaspBackend.id,
      version: '3.0.1',
      changelogMd: '## VASP Pro v3.0.1\n\n- Bug fixes for k-point generation\n- Improved GPU support',
      fileUrl: 'http://localhost:9000/qc-modules/vasp-pro-3.0.1.tar.gz',
      fileSize: 3145728,
      sha256: '789012345678901234567890123456789012345678901234567890a1b2c3d4e5f6',
      isApproved: true,
      reviewerId: adminUser.id,
      publishedAt: new Date('2024-01-10'),
    },
  })

  // Add some reviews
  await prisma.review.upsert({
    where: {
      moduleId_userId: {
        moduleId: orcaBackend.id,
        userId: user2.id
      }
    },
    update: {},
    create: {
      moduleId: orcaBackend.id,
      userId: user2.id,
      rating: 5,
      comment: 'Excellent backend! The parallel execution works flawlessly and the auto-retry saved me countless hours.',
    },
  })

  await prisma.review.upsert({
    where: {
      moduleId_userId: {
        moduleId: moldenAnalyser.id,
        userId: user1.id
      }
    },
    update: {},
    create: {
      moduleId: moldenAnalyser.id,
      userId: user1.id,
      rating: 4,
      comment: 'Great analysis tools. The orbital visualization is particularly impressive.',
    },
  })

  console.log('Database seeded successfully!')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
