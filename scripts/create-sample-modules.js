#!/usr/bin/env node

const fs = require('fs')
const path = require('path')
const tar = require('tar')

// Create sample module packages for testing

const sampleModules = [
  {
    name: 'orca-classic',
    kind: 'backend',
    version: '2.1.0',
    license: 'MIT',
    language: 'Python',
    supported_engines: ['ORCA'],
    min_qc_version: '1.0.0',
    description: 'High-performance ORCA quantum chemistry backend',
    author: 'Alice Chen',
    files: {
      'module.toml': `name = "ORCA Classic"
kind = "backend"
version = "2.1.0"
license = "MIT"
language = "Python"
supported_engines = ["ORCA"]
min_qc_version = "1.0.0"

[entrypoint]
file = "src/orca_backend.py"
class = "ORCABackend"

[meta]
author = "Alice Chen"
homepage = "https://github.com/alice/orca-classic"
description = "High-performance ORCA quantum chemistry backend with parallel execution"

[dependencies]
python = ">=3.9"
orca = ">=6.0.0"
numpy = ">=1.20.0"`,
      'README.md': `# ORCA Classic Backend

A robust and feature-rich backend for running ORCA quantum chemistry calculations.

## Features

- Parallel execution support
- Automatic retry mechanisms
- Memory management
- Input generation and output parsing

## Installation

\`\`\`bash
qc module install orca-classic
\`\`\`

## Usage

\`\`\`bash
qc run --backend orca-classic structure.xyz
\`\`\``,
      'src/orca_backend.py': `"""
ORCA Classic Backend for QC Framework
"""

class ORCABackend:
    def __init__(self, config):
        self.config = config
        
    def run(self, input_file):
        """Run ORCA calculation"""
        pass
        
    def parse_output(self, output_file):
        """Parse ORCA output"""
        pass`,
      'tests/test_backend.py': `import unittest
from src.orca_backend import ORCABackend

class TestORCABackend(unittest.TestCase):
    def test_init(self):
        backend = ORCABackend({})
        self.assertIsInstance(backend, ORCABackend)`
    }
  },
  {
    name: 'molden-analyzer',
    kind: 'analyser',
    version: '1.5.2',
    license: 'BSD-3-Clause',
    language: 'Python',
    supported_engines: ['ORCA', 'Gaussian', 'MOLPRO'],
    min_qc_version: '0.9.0',
    description: 'Advanced molecular orbital and electron density analysis',
    author: 'Bob Johnson',
    files: {
      'module.toml': `name = "Molden Analyzer"
kind = "analyser"
version = "1.5.2"
license = "BSD-3-Clause"
language = "Python"
supported_engines = ["ORCA", "Gaussian", "MOLPRO"]
min_qc_version = "0.9.0"

[entrypoint]
file = "src/molden_analyzer.py"
class = "MoldenAnalyzer"

[meta]
author = "Bob Johnson"
homepage = "https://github.com/bob/molden-analyzer"
description = "Advanced molecular orbital and electron density analysis from Molden files"

[dependencies]
python = ">=3.9"
numpy = ">=1.20.0"
matplotlib = ">=3.5.0"`,
      'README.md': `# Molden Analyzer

Comprehensive analysis toolkit for molecular orbitals and electron density.

## Features

- Orbital visualization
- Population analysis
- Density mapping
- Bond analysis

## Usage

\`\`\`bash
qc analyze --analyser molden-analyzer structure.molden
\`\`\``,
      'src/molden_analyzer.py': `"""
Molden Analyzer for QC Framework
"""

class MoldenAnalyzer:
    def __init__(self, config):
        self.config = config
        
    def analyze(self, molden_file):
        """Analyze molden file"""
        pass`,
      'tests/test_analyzer.py': `import unittest
from src.molden_analyzer import MoldenAnalyzer

class TestMoldenAnalyzer(unittest.TestCase):
    def test_init(self):
        analyzer = MoldenAnalyzer({})
        self.assertIsInstance(analyzer, MoldenAnalyzer)`
    }
  },
  {
    name: 'vasp-pro',
    kind: 'backend',
    version: '3.0.1',
    license: 'MIT',
    language: 'Python',
    supported_engines: ['VASP'],
    min_qc_version: '1.1.0',
    description: 'Professional VASP backend with advanced features',
    author: 'Charlie Davis',
    files: {
      'module.toml': `name = "VASP Pro"
kind = "backend"
version = "3.0.1"
license = "MIT"
language = "Python"
supported_engines = ["VASP"]
min_qc_version = "1.1.0"

[entrypoint]
file = "src/vasp_backend.py"
class = "VASPBackend"

[meta]
author = "Charlie Davis"
homepage = "https://github.com/charlie/vasp-pro"
description = "Professional VASP backend with advanced k-point sampling and convergence optimization"

[dependencies]
python = ">=3.9"
vasp = ">=6.0.0"
pymatgen = ">=2022.0.0"`,
      'README.md': `# VASP Pro Backend

Professional-grade VASP backend optimized for materials science calculations.

## Key Features

- Intelligent k-point mesh generation
- Automatic convergence testing
- GPU acceleration support
- Advanced mixing algorithms

## Supported Calculations

- Total energy calculations
- Geometry optimization  
- Molecular dynamics
- Band structure calculations`,
      'src/vasp_backend.py': `"""
VASP Pro Backend for QC Framework
"""

class VASPBackend:
    def __init__(self, config):
        self.config = config
        
    def run(self, input_files):
        """Run VASP calculation"""
        pass`,
      'tests/test_vasp.py': `import unittest
from src.vasp_backend import VASPBackend

class TestVASPBackend(unittest.TestCase):
    def test_init(self):
        backend = VASPBackend({})
        self.assertIsInstance(backend, VASPBackend)`
    }
  }
]

async function createSampleModule(moduleData) {
  const tempDir = path.join(__dirname, 'temp', moduleData.name)
  const outputPath = path.join(__dirname, 'sample-modules', `${moduleData.name}-${moduleData.version}.tar.gz`)

  // Create temp directory
  fs.mkdirSync(tempDir, { recursive: true })

  // Write files
  for (const [filePath, content] of Object.entries(moduleData.files)) {
    const fullPath = path.join(tempDir, filePath)
    const dir = path.dirname(fullPath)
    fs.mkdirSync(dir, { recursive: true })
    fs.writeFileSync(fullPath, content)
  }

  // Create output directory
  fs.mkdirSync(path.dirname(outputPath), { recursive: true })

  // Create tar.gz
  await tar.create(
    {
      gzip: true,
      file: outputPath,
      cwd: tempDir
    },
    Object.keys(moduleData.files)
  )

  // Clean up temp directory
  fs.rmSync(tempDir, { recursive: true, force: true })

  console.log(`Created: ${outputPath}`)
}

async function main() {
  console.log('Creating sample module packages...')
  
  for (const moduleData of sampleModules) {
    await createSampleModule(moduleData)
  }
  
  console.log('Sample modules created successfully!')
  console.log('You can find them in: scripts/sample-modules/')
}

if (require.main === module) {
  main().catch(console.error)
}
