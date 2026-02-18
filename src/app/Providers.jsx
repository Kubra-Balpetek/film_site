"use client"
import React from 'react'
import { ThemeProvider } from 'next-themes'

const Providers = ({children}) => {
  return (
    <ThemeProvider enableSystem={true} attribute="class">
        <div className="bg-yogurt dark:bg-darkblue min-h-screen transition-colors duration-300">
            {children}
        </div>
    </ThemeProvider>
  )
}

export default Providers