import * as React from "react"
import { cn } from "@/lib/utils"

export interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'subtle'
  size?: 'sm' | 'md' | 'lg'
  glow?: boolean
}

const GlassCard = React.forwardRef<HTMLDivElement, GlassCardProps>(
  ({ className, variant = 'default', size = 'md', glow = false, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          // 基础结构
          "relative overflow-hidden rounded-2xl",
          
          // 毛玻璃效果
          "bg-white/5 backdrop-blur-md",
          
          // 边框和阴影
          "border border-white/10 shadow-xl",
          
          // Linear风格渐变边框效果
          "before:absolute before:inset-0 before:rounded-2xl before:bg-gradient-to-br before:from-white/20 before:via-transparent before:to-white/5 before:opacity-50",
          
          // 尺寸变体
          {
            "p-4": size === 'sm',
            "p-6": size === 'md', 
            "p-8": size === 'lg',
          },
          
          // 样式变体
          {
            "bg-white/5": variant === 'default',
            "bg-white/3": variant === 'subtle',
          },
          
          // 发光效果
          glow && "shadow-2xl shadow-blue-500/20",
          
          // 降级支持
          "supports-[backdrop-filter]:bg-white/5",
          "supports-[not(backdrop-filter)]:bg-neutral-900/90",
          
          className
        )}
        {...props}
      >
        {/* 内容层 */}
        <div className="relative z-10">
          {children}
        </div>
        
        {/* Linear微光效果 */}
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent opacity-60" />
      </div>
    )
  }
)

GlassCard.displayName = "GlassCard"

export { GlassCard }
