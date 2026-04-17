'use client'

import * as React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { 
  Home, 
  MessageCircleQuestion, 
  Shield, 
  Play, 
  Brain, 
  Users, 
  Settings,
  ArrowLeft,
  Menu,
  X
} from 'lucide-react'
import { APP_NAME, NAVIGATION_ITEMS } from '@/lib/constants'
import { cn } from '@/lib/utils'
import { useMobile } from '@/hooks/use-mobile'

interface AppShellProps {
  children: React.ReactNode
}

export function AppShell({ children }: AppShellProps) {
  const pathname = usePathname()
  const isMobile = useMobile()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false)

  const iconMap = {
    Home,
    MessageCircleQuestion,
    Shield,
    Play,
    Brain,
    Users,
    Settings
  }

  const currentPage = NAVIGATION_ITEMS.find(item => item.href === pathname)

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Navigation Bar */}
      <nav className="bg-white shadow-sm border-b sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo and Title */}
            <Link href="/" className="flex items-center gap-2">
              <Shield className="h-6 w-6 text-blue-600" />
              <span className="text-lg font-semibold text-gray-900">{APP_NAME}</span>
            </Link>

            {/* Mobile menu button */}
            {isMobile && (
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                aria-label="Toggle navigation menu"
              >
                {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </Button>
            )}

            {/* Desktop navigation */}
            {!isMobile && (
              <div className="flex items-center gap-2">
                <Link href="/app/settings">
                  <Button variant="ghost" size="sm">
                    <Settings className="w-4 h-4 mr-2" />
                    Settings
                  </Button>
                </Link>
                <Link href="/">
                  <Button variant="outline" size="sm">
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Exit App
                  </Button>
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {isMobile && isMobileMenuOpen && (
          <div className="bg-white border-t">
            <div className="px-4 py-2 space-y-1">
              {NAVIGATION_ITEMS.map((item) => {
                const IconComponent = iconMap[item.icon as keyof typeof iconMap]
                const isActive = pathname === item.href
                
                return (
                  <Link 
                    key={item.id} 
                    href={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <div className={cn(
                      'flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors',
                      isActive 
                        ? 'bg-blue-100 text-blue-700' 
                        : 'text-gray-700 hover:bg-gray-100'
                    )}>
                      <IconComponent className="w-5 h-5" />
                      <span>{item.label}</span>
                    </div>
                  </Link>
                )
              })}
              
              <div className="pt-2 mt-2 border-t">
                <Link href="/" onClick={() => setIsMobileMenuOpen(false)}>
                  <div className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-100">
                    <ArrowLeft className="w-5 h-5" />
                    <span>Exit App</span>
                  </div>
                </Link>
              </div>
            </div>
          </div>
        )}
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Desktop sidebar + content layout */}
        {!isMobile ? (
          <div className="flex gap-8">
            {/* Sidebar Navigation */}
            <aside className="w-64 flex-shrink-0">
              <Card className="p-4 sticky top-24">
                <nav className="space-y-2">
                  {NAVIGATION_ITEMS.map((item) => {
                    const IconComponent = iconMap[item.icon as keyof typeof iconMap]
                    const isActive = pathname === item.href
                    
                    return (
                      <Link key={item.id} href={item.href}>
                        <div className={cn(
                          'flex items-center gap-3 px-3 py-3 rounded-lg text-sm font-medium transition-colors',
                          'hover:bg-gray-100',
                          isActive && 'bg-blue-100 text-blue-700 hover:bg-blue-100'
                        )}>
                          <IconComponent className="w-5 h-5" />
                          <div className="flex flex-col">
                            <span>{item.label}</span>
                            <span className="text-xs text-gray-500 font-normal">
                              {item.description}
                            </span>
                          </div>
                        </div>
                      </Link>
                    )
                  })}
                </nav>
              </Card>
            </aside>

            {/* Main content */}
            <main className="flex-1">
              {/* Page header */}
              {currentPage && (
                <div className="mb-6">
                  <h1 className="text-3xl font-bold text-gray-900">{currentPage.label}</h1>
                  <p className="text-gray-600 mt-1">{currentPage.description}</p>
                </div>
              )}
              {children}
            </main>
          </div>
        ) : (
          /* Mobile content */
          <main>
            {/* Mobile page header */}
            {currentPage && (
              <div className="mb-6 text-center">
                <h1 className="text-2xl font-bold text-gray-900">{currentPage.label}</h1>
                <p className="text-gray-600 mt-1 text-sm">{currentPage.description}</p>
              </div>
            )}
            {children}
          </main>
        )}
      </div>
    </div>
  )
}