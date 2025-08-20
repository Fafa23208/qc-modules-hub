import * as React from "react"
import { cn } from "@/lib/utils"

export interface GlassButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'subtle'
  size?: 'sm' | 'md' | 'lg'
  asChild?: boolean
  glow?: boolean
}

const GlassButton = React.forwardRef<HTMLButtonElement, GlassButtonProps>(
  ({ className, variant = 'primary', size = 'md', asChild = false, glow = false, ...props }, ref) => {
    // 简化实现，不使用Radix UI Slot
    if (asChild) {
      // 如果需要作为子元素，返回带有所有样式的div
      // 只传递安全的属性
      const safeProps: React.HTMLAttributes<HTMLDivElement> = {}
      
      // 安全地复制兼容的属性
      if (props.style) safeProps.style = props.style
      if (props.id) safeProps.id = props.id
      if (props.title) safeProps.title = props.title
      if (props['aria-label']) safeProps['aria-label'] = props['aria-label']
      if (props['aria-describedby']) safeProps['aria-describedby'] = props['aria-describedby']
      if (props['aria-hidden'] !== undefined) safeProps['aria-hidden'] = props['aria-hidden']
      if (props.role) safeProps.role = props.role
      if (props.tabIndex !== undefined) safeProps.tabIndex = props.tabIndex
      if (props.onClick) safeProps.onClick = props.onClick
      if (props.onMouseEnter) safeProps.onMouseEnter = props.onMouseEnter
      if (props.onMouseLeave) safeProps.onMouseLeave = props.onMouseLeave
      if (props.onFocus) safeProps.onFocus = props.onFocus
      if (props.onBlur) safeProps.onBlur = props.onBlur
      if (props.onKeyDown) safeProps.onKeyDown = props.onKeyDown
      if (props.onKeyUp) safeProps.onKeyUp = props.onKeyUp
      
      return (
        <div
          className={cn(
            // 基础样式
            "relative inline-flex items-center justify-center whitespace-nowrap rounded-xl font-medium",
            "transition-all duration-200 ease-in-out",
            "outline-none focus-visible:ring-2 focus-visible:ring-white/30 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent",
            
            // 毛玻璃效果
            "backdrop-blur-md border",
            
            // 尺寸变体
            {
              "h-8 px-3 text-xs": size === 'sm',
              "h-10 px-4 text-sm": size === 'md',
              "h-12 px-6 text-base": size === 'lg',
            },
            
            // 样式变体
            variant === 'primary' && [
              "bg-gradient-to-r from-white/10 to-white/5",
              "border-white/20 text-white",
              "hover:from-white/15 hover:to-white/10 hover:border-white/30",
              "active:from-white/5 active:to-white/3 active:scale-95",
              "shadow-lg",
            ],
            
            variant === 'subtle' && [
              "bg-white/5 border-white/10 text-white/90",
              "hover:bg-white/10 hover:border-white/20 hover:text-white",
              "active:bg-white/3 active:scale-95",
              "shadow-md",
            ],
            
            // 发光效果
            glow && "shadow-xl shadow-blue-500/25",
            
            // 降级支持
            "supports-[backdrop-filter]:bg-gradient-to-r",
            "supports-[not(backdrop-filter)]:bg-neutral-800/90",
            
            className
          )}
          {...safeProps}
        >
          {/* Linear微光顶部线条 */}
          {variant === 'primary' && (
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent" />
          )}
          {props.children}
        </div>
      )
    }
    
    return (
      <button
        className={cn(
          // 基础样式
          "relative inline-flex items-center justify-center whitespace-nowrap rounded-xl font-medium",
          "transition-all duration-200 ease-in-out",
          "outline-none focus-visible:ring-2 focus-visible:ring-white/30 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent",
          
          // 毛玻璃效果
          "backdrop-blur-md border",
          
          // 尺寸变体
          {
            "h-8 px-3 text-xs": size === 'sm',
            "h-10 px-4 text-sm": size === 'md',
            "h-12 px-6 text-base": size === 'lg',
          },
          
          // 样式变体
          variant === 'primary' && [
            "bg-gradient-to-r from-white/10 to-white/5",
            "border-white/20 text-white",
            "hover:from-white/15 hover:to-white/10 hover:border-white/30",
            "active:from-white/5 active:to-white/3 active:scale-95",
            "shadow-lg",
          ],
          
          variant === 'subtle' && [
            "bg-white/5 border-white/10 text-white/90",
            "hover:bg-white/10 hover:border-white/20 hover:text-white",
            "active:bg-white/3 active:scale-95",
            "shadow-md",
          ],
          
          // 发光效果
          glow && "shadow-xl shadow-blue-500/25",
          
          // 禁用状态
          "disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100",
          
          // 降级支持
          "supports-[backdrop-filter]:bg-gradient-to-r",
          "supports-[not(backdrop-filter)]:bg-neutral-800/90",
          
          className
        )}
        ref={ref}
        {...props}
      >
        {/* Linear微光顶部线条 */}
        {variant === 'primary' && (
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent" />
        )}
      </button>
    )
  }
)

GlassButton.displayName = "GlassButton"

export { GlassButton }
