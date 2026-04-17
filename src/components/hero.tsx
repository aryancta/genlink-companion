'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { LargeButton } from '@/components/large-button'
import { ArrowRight, Shield, GraduationCap, Heart } from 'lucide-react'
import { APP_NAME, APP_TAGLINE } from '@/lib/constants'

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-blue-50 to-white py-20 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <div className="mb-8 flex justify-center">
            <div className="flex items-center gap-2 rounded-full bg-blue-100 px-4 py-2 text-sm font-medium text-blue-700">
              <Shield className="h-4 w-4" />
              Senior-First Design
            </div>
          </div>
          
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">
            {APP_NAME}
          </h1>
          
          <p className="mt-6 text-lg leading-8 text-gray-600 sm:text-xl">
            {APP_TAGLINE}
          </p>
          
          <div className="mt-10 flex items-center justify-center gap-x-6">
            <Link href="/app">
              <LargeButton 
                size="xl"
                icon={ArrowRight}
                className="bg-blue-600 hover:bg-blue-700 text-white"
              >
                Get Started
                <span className="sr-only">Enter the GenLink Companion app</span>
              </LargeButton>
            </Link>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-6">
            <div className="rounded-lg bg-white p-6 shadow-sm border">
              <GraduationCap className="h-8 w-8 text-blue-600 mx-auto mb-3" />
              <h3 className="font-semibold text-gray-900 mb-2">Easy Learning</h3>
              <p className="text-sm text-gray-600">Step-by-step guidance for everyday tech tasks</p>
            </div>
            
            <div className="rounded-lg bg-white p-6 shadow-sm border">
              <Shield className="h-8 w-8 text-green-600 mx-auto mb-3" />
              <h3 className="font-semibold text-gray-900 mb-2">Stay Safe</h3>
              <p className="text-sm text-gray-600">Instantly check messages for scam warning signs</p>
            </div>
            
            <div className="rounded-lg bg-white p-6 shadow-sm border">
              <Heart className="h-8 w-8 text-purple-600 mx-auto mb-3" />
              <h3 className="font-semibold text-gray-900 mb-2">Build Confidence</h3>
              <p className="text-sm text-gray-600">Practice in a safe, supportive environment</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}