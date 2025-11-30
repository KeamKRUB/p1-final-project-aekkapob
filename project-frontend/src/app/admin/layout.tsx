"use client";

import AuthGuard from '@/components/auth/AuthGuard'

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <AuthGuard role="ADMIN">
      <div className="min-h-screen bg-gray-100">
        <main className="container mx-auto px-6 py-8">
          {children}
        </main>
      </div>
    </AuthGuard>
  )
}