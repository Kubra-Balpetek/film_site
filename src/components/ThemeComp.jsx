"use client"
import React, { useState, useEffect } from 'react'
import { CiDark, CiLight } from 'react-icons/ci'
import { useTheme } from 'next-themes'

function ThemeComp() {
  const [mounted, setMounted] = useState(false)
  const { systemTheme, theme, setTheme } = useTheme()

  // Sayfa yüklendikten sonra (client-side) çalışması için
  useEffect(() => {
    setMounted(true)
  }, [])

  // Eğer sayfa henüz yüklenmediyse hiçbir şey gösterme (hata almamak için)
  if (!mounted) return null

  // Sistemin temasını veya seçili temayı al
  const themeMode = theme === 'system' ? systemTheme : theme

  return (
    <div className="cursor-pointer">
      {themeMode === 'dark' ? (
        <CiLight onClick={() => setTheme('light')} size={25} />
      ) : (
        <CiDark onClick={() => setTheme('dark')} size={25} />
      )}
    </div>
  )
}

export default ThemeComp