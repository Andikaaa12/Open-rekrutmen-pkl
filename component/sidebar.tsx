'use client'

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"
import { cn } from "@/lib/utils"

const menu = [
  { name: "Dashboard", href: "/dashboard" },
  { name: "Kelola Informasi", href: "/dashboard/informasi" },
  { name: "Kelola Pendaftaran", href: "/dashboard/pendaftaran" },
  { name: "Seleksi", href: "/dashboard/seleksi" },
  { name: "Kelola Anggota", href: "/dashboard/anggota" },
  { name: "Kelola User", href: "/dashboard/user" },
  { name: "Laporan", href: "/dashboard/laporan" },
]

export default function Sidebar() {
  const pathname = usePathname()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  return (
    <aside className="w-64 min-h-screen border-r bg-white p-4">
      <h2 className="text-lg font-semibold mb-6">
        Sistem PKL
      </h2>

      <nav className="flex flex-col gap-1">
        {menu.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "px-3 py-2 rounded-md text-sm transition-all",
              "hover:bg-gray-100",
              pathname === item.href
                ? "bg-gray-200 font-semibold"
                : "text-gray-600"
            )}
          >
            {item.name}
          </Link>
        ))}
      </nav>
    </aside>
  )
}