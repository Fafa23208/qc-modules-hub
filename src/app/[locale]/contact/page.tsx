import { MapPin, Building, Mail, Printer } from 'lucide-react'
import { PageBackground } from '@/components/common/PageBackground'

export const metadata = { 
  title: 'Contact - QC Modules Hub',
  description: 'Contact information for quantum chemistry research team'
}

export default function ContactPage() {
  return (
    <PageBackground>

      <main className="relative min-h-[92vh]">
        <section className="mx-auto max-w-4xl px-4 py-16 md:py-20">
          <div className="contact-glass-card p-6 md:p-8 supports-[not(backdrop-filter)]:contact-glass-card">
          <h1 className="text-3xl md:text-4xl font-semibold text-white mb-2">Contact Information</h1>
          <p className="text-white/70 mb-8">Get in touch with our research team</p>

          {/* 使用grid确保不重叠，设置合适的gap */}
          <div className="grid gap-6">
            {/* Location */}
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 mt-1">
                <MapPin className="h-5 w-5 text-blue-400" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-white/60 text-sm font-medium mb-1">Location</div>
                <div className="text-white/90 leading-relaxed">
                  Hui Oi Chow Science Building, Department of Chemistry,<br/>
                  The University of Hong Kong, Pukfulam Road
                </div>
              </div>
            </div>

            {/* Office */}
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 mt-1">
                <Building className="h-5 w-5 text-green-400" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-white/60 text-sm font-medium mb-1">Office</div>
                <div className="text-white/90">HOC 409</div>
              </div>
            </div>

            {/* Lab */}
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 mt-1">
                <Building className="h-5 w-5 text-purple-400" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-white/60 text-sm font-medium mb-1">Lab</div>
                <div className="text-white/90">HOC 411 / 319</div>
              </div>
            </div>

            {/* Email - 确保显示文本并可点击 */}
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 mt-1">
                <Mail className="h-5 w-5 text-cyan-400" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-white/60 text-sm font-medium mb-1">Email</div>
                <a 
                  href="mailto:tenghao.wang@ccc.ox.ac.uk"
                  className="text-white/90 hover:text-cyan-300 transition-colors underline decoration-cyan-400 underline-offset-2 break-all"
                >
                  tenghao.wang@ccc.ox.ac.uk
                </a>
              </div>
            </div>

            {/* Fax */}
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 mt-1">
                <Printer className="h-5 w-5 text-orange-400" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-white/60 text-sm font-medium mb-1">Fax</div>
                <div className="text-white/90">+852 2915 5176</div>
              </div>
            </div>
          </div>

          {/* 底部装饰 */}
          <div className="mt-8 pt-6 border-t border-white/10">
            <div className="text-center">
              <p className="text-sm text-white/60">
                Research Focus: Quantum Chemistry & Materials Modeling
              </p>
            </div>
          </div>
          </div>
        </section>
      </main>
    </PageBackground>
  )
}