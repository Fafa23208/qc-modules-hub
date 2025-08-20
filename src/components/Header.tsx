'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Search, Globe, User, Menu, X } from 'lucide-react';
import { NAV } from '@/config/nav';

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <header className="nav-research">
      <div className="container-research">
        <div className="flex items-center justify-between h-16">
          {/* 左侧：Logo + 项目名 */}
          <div className="flex items-center space-x-3">
            <Link href={NAV.brand.href} className="flex items-center space-x-2 group">
              <div className="w-8 h-8 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-lg flex items-center justify-center">
                <span className="text-sm font-bold text-white">QC</span>
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-semibold text-white group-hover:text-emerald-400 transition-colors">
                  {NAV.brand.label}
                </span>
                <span className="text-xs text-muted hidden sm:block">
                  {NAV.brand.description}
                </span>
              </div>
            </Link>
          </div>

          {/* 中间：主导航 */}
          <nav className="hidden lg:flex items-center space-x-1">
            {NAV.main.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="px-3 py-2 text-sm font-medium text-secondary hover:text-primary hover:bg-card rounded-lg transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* 右侧：搜索 + 语言 + 登录 */}
          <div className="hidden md:flex items-center space-x-3">
            {/* 搜索框 */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted" />
              <input
                type="text"
                placeholder="Search modules…"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-64 pl-10 pr-4 py-2 bg-card border border-border rounded-lg text-sm text-primary placeholder-muted focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>

            {/* 语言切换 */}
            <button 
              className="flex items-center space-x-1 px-3 py-2 text-sm text-secondary hover:text-primary rounded-lg hover:bg-card transition-colors"
              onClick={() => {
                const currentPath = window.location.pathname;
                const newPath = currentPath.startsWith('/zh') 
                  ? currentPath.replace('/zh', '/en')
                  : currentPath.startsWith('/en')
                  ? currentPath.replace('/en', '/zh')
                  : '/zh' + currentPath;
                window.location.href = newPath;
              }}
            >
              <Globe className="h-4 w-4" />
              <span>EN / 中文</span>
            </button>

            {/* 登录按钮 */}
            <Link href="/auth/login" className="btn-secondary">
              <User className="h-4 w-4" />
              <span>Login</span>
            </Link>
          </div>

          {/* 移动端菜单按钮 */}
          <button
            className="md:hidden p-2 text-secondary hover:text-primary transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle mobile menu"
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* 移动端菜单 */}
        {isMobileMenuOpen && (
          <div className="lg:hidden border-t border-border bg-card/50 backdrop-blur-sm">
            <div className="py-4 space-y-2">
              {/* 移动端搜索 */}
              <div className="relative mb-4">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted" />
                <input
                  type="text"
                  placeholder="Search modules…"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-card border border-border rounded-lg text-sm text-primary placeholder-muted focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                />
              </div>

              {/* 移动端导航 */}
              {NAV.main.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="block px-4 py-3 text-base text-secondary hover:text-primary hover:bg-card/50 rounded-lg transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ))}

              {/* 移动端底部 */}
              <div className="pt-4 mt-4 border-t border-border space-y-2">
                <button 
                  className="w-full flex items-center justify-center space-x-2 px-4 py-3 text-sm text-secondary hover:text-primary rounded-lg hover:bg-card/50 transition-colors"
                  onClick={() => {
                    const currentPath = window.location.pathname;
                    const newPath = currentPath.startsWith('/zh') 
                      ? currentPath.replace('/zh', '/en')
                      : currentPath.startsWith('/en')
                      ? currentPath.replace('/en', '/zh')
                      : '/zh' + currentPath;
                    window.location.href = newPath;
                  }}
                >
                  <Globe className="h-4 w-4" />
                  <span>EN / 中文</span>
                </button>
                <Link 
                  href="/auth/login"
                  className="w-full flex items-center justify-center space-x-2 px-4 py-3 text-sm bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <User className="h-4 w-4" />
                  <span>Login</span>
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
