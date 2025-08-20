'use client'

import { ArrowRight, Download } from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center">
      {/* 背景：柔和网格渐变 */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900"></div>
        <div 
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `
              linear-gradient(rgba(32, 201, 151, 0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(32, 201, 151, 0.1) 1px, transparent 1px)
            `,
            backgroundSize: '40px 40px'
          }}
        ></div>
      </div>

      <div className="container-research section-padding">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* 左列：标题和CTA */}
          <div className="space-y-8">
            <div className="space-y-6">
              <h1 className="text-5xl lg:text-6xl font-semibold leading-tight">
                把重复的计算，
                <br />
                <span className="text-gradient-brand">交给可复用的模块</span>
              </h1>
              
              <p className="text-xl text-secondary leading-relaxed max-w-2xl">
                统一清单格式 · 一键上传审核 · 版本化分发
                <br />
                为量子化学和材料科学研究者提供高效的计算自动化解决方案
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button className="btn-primary text-lg px-8 py-4">
                <span>快速开始</span>
                <ArrowRight className="h-5 w-5" />
              </button>
              
              <button className="btn-secondary text-lg px-8 py-4">
                <Download className="h-5 w-5" />
                <span>下载 v0.2.1</span>
              </button>
            </div>
          </div>

          {/* 右列：模块卡片拼贴 */}
          <div className="grid grid-cols-2 gap-4">
            {/* ORCA Backend 卡片 */}
            <div className="card-research p-6 space-y-4">
              <div className="flex items-center justify-between">
                <div className="badge badge-backend">Backend</div>
                <div className="w-10 h-10 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-lg flex items-center justify-center">
                  <span className="text-sm font-bold text-white">OR</span>
                </div>
              </div>
              <div>
                <h3 className="font-semibold text-lg">ORCA Classic</h3>
                <p className="text-secondary text-sm">
                  High-performance quantum chemistry calculations
                </p>
              </div>
              <div className="flex items-center justify-between text-sm text-muted">
                <span>v2.1.3</span>
                <span>1.2k downloads</span>
              </div>
            </div>

            {/* VASP Backend 卡片 */}
            <div className="card-research p-6 space-y-4">
              <div className="flex items-center justify-between">
                <div className="badge badge-backend">Backend</div>
                <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-blue-600 rounded-lg flex items-center justify-center">
                  <span className="text-sm font-bold text-white">VA</span>
                </div>
              </div>
              <div>
                <h3 className="font-semibold text-lg">VASP Runner</h3>
                <p className="text-secondary text-sm">
                  Materials simulation workflows
                </p>
              </div>
              <div className="flex items-center justify-between text-sm text-muted">
                <span>v1.8.2</span>
                <span>856 downloads</span>
              </div>
            </div>

            {/* XYZ Analyser 卡片 */}
            <div className="card-research p-6 space-y-4">
              <div className="flex items-center justify-between">
                <div className="badge badge-analyser">Analyser</div>
                <div className="w-10 h-10 bg-gradient-to-br from-purple-400 to-purple-600 rounded-lg flex items-center justify-center">
                  <span className="text-sm font-bold text-white">XY</span>
                </div>
              </div>
              <div>
                <h3 className="font-semibold text-lg">XYZ Parser</h3>
                <p className="text-secondary text-sm">
                  Molecular structure analysis
                </p>
              </div>
              <div className="flex items-center justify-between text-sm text-muted">
                <span>v3.0.1</span>
                <span>2.1k downloads</span>
              </div>
            </div>

            {/* Freq Analyser 卡片 */}
            <div className="card-research p-6 space-y-4">
              <div className="flex items-center justify-between">
                <div className="badge badge-analyser">Analyser</div>
                <div className="w-10 h-10 bg-gradient-to-br from-orange-400 to-orange-600 rounded-lg flex items-center justify-center">
                  <span className="text-sm font-bold text-white">FR</span>
                </div>
              </div>
              <div>
                <h3 className="font-semibold text-lg">Freq Analyser</h3>
                <p className="text-secondary text-sm">
                  Vibrational frequency analysis
                </p>
              </div>
              <div className="flex items-center justify-between text-sm text-muted">
                <span>v1.4.7</span>
                <span>673 downloads</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
