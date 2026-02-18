"use client"
import React from 'react'
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'

const Tabs = () => {
    const searchParams = useSearchParams()
    const genre = searchParams.get("genre")

    const tabs = [
        {
            name: "En Populer",
            url : "popular"
        },
        {
            name: "En Son",
            url : "latest"
        },
        {
            name: "Yakında Geliyor",
            url : "upcoming"
        },
    ]

return (
  <div className='p-5 m-5 bg-pink dark:bg-blueberry flex items-center justify-center gap-7 transition-all rounded-lg shadow-sm'>
      {
          tabs.map((tab, i) => (
              <Link 
                key={i}
                className={`cursor-pointer hover:opacity-75 transition-opacity font-medium ${
                  genre === tab.url 
                  ? "underline underline-offset-8 text-bordo" 
                  : "text-gray-700 dark:text-blue-200"
                }`} 
                href={`/?genre=${tab.url}`}
              >
                {tab.name}
              </Link>
          ))
      }
  </div>
)
}

export default Tabs