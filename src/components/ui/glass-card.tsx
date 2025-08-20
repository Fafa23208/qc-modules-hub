import * as React from "react"
import { cn } from "@/lib/utils"

export interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'hover' | 'interactive' | 'solid-fallback'
  blur?: 'sm' | 'md' | 'lg' | 'xl'
  opacity?: 'light' | 'medium' | 'strong'
}

const glassVariants = {
  variant: {
    default: 'bg-white/[0.06] border-white/[0.08]',
    hover: 'bg-white/[0.06] border-white/[0.08] hover:bg-white/[0.1] hover:border-white/[0.12] transition-all duration-300',
    interactive: 'bg-white/[0.06] border-white/[0.08] hover:bg-white/[0.1] hover:border-white/[0.12] hover:scale-[1.02] transition-all duration-300 cursor-pointer',
    'solid-fallback': 'bg-dark-300/90 border-dark-400/50' // 不支持backdrop-filter时的降级方案
  },
  blur: {
    sm: 'backdrop-blur-sm',
    md: 'backdrop-blur-md',
    lg: 'backdrop-blur-lg',
    xl: 'backdrop-blur-xl'
  },
  opacity: {
    light: 'bg-opacity-60',
    medium: 'bg-opacity-80',
    strong: 'bg-opacity-90'
  }
}

const GlassCard = React.forwardRef<HTMLDivElement, GlassCardProps>(
  ({ className, variant = 'default', blur = 'md', opacity = 'medium', children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          // 基础样式
          "rounded-xl border backdrop-blur-md",
          // 阴影和3D效果
          "shadow-2xl shadow-black/20",
          // 内部光影效果
          "before:absolute before:inset-0 before:rounded-xl before:bg-gradient-to-br before:from-white/[0.08] before:to-transparent before:opacity-60",
          // 相对定位以支持before伪元素
          "relative overflow-hidden",
          // 变体样式
          glassVariants.variant[variant],
          glassVariants.blur[blur],
          // 自定义类名
          className
        )}
        {...props}
      >
        {/* 内容容器 */}
        <div className="relative z-10">
          {children}
        </div>
      </div>
    )
  }
)

GlassCard.displayName = "GlassCard"

// 特殊的Hero卡片变体
const HeroGlassCard = React.forwardRef<HTMLDivElement, GlassCardProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <GlassCard
        ref={ref}
        variant="hover"
        blur="lg"
        className={cn(
          "p-8 md:p-12",
          "bg-black/20 border-white/10",
          "shadow-2xl shadow-black/40",
          "animate-fade-in",
          className
        )}
        {...props}
      >
        {children}
      </GlassCard>
    )
  }
)

HeroGlassCard.displayName = "HeroGlassCard"

// 内容卡片变体
const ContentGlassCard = React.forwardRef<HTMLDivElement, GlassCardProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <GlassCard
        ref={ref}
        variant="hover"
        blur="md"
        className={cn(
          "p-6",
          "bg-white/[0.04] border-white/[0.06]",
          "animate-slide-up",
          className
        )}
        {...props}
      >
        {children}
      </GlassCard>
    )
  }
)

ContentGlassCard.displayName = "ContentGlassCard"

// 检测是否支持backdrop-filter的Hook
export function useBackdropFilterSupport() {
  const [isSupported, setIsSupported] = React.useState(true)

  React.useEffect(() => {
    // 检测CSS属性支持
    const testElement = document.createElement('div')
    testElement.style.backdropFilter = 'blur(1px)'
    
    const isBackdropFilterSupported = testElement.style.backdropFilter !== ''
    
    // 检测用户是否开启了减少动画
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    
    setIsSupported(isBackdropFilterSupported && !prefersReducedMotion)
  }, [])

  return isSupported
}

// 智能Glass卡片 - 自动检测支持并降级
const SmartGlassCard = React.forwardRef<HTMLDivElement, GlassCardProps>(
  ({ variant = 'default', ...props }, ref) => {
    const isSupported = useBackdropFilterSupport()
    
    return (
      <GlassCard
        ref={ref}
        variant={isSupported ? variant : 'solid-fallback'}
        {...props}
      />
    )
  }
)

SmartGlassCard.displayName = "SmartGlassCard"

export { GlassCard, HeroGlassCard, ContentGlassCard, SmartGlassCard }
