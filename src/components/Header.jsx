"use client"
import React from 'react'
import {BiSearch} from 'react-icons/bi'
import ThemeComp from './ThemeComp'
import { useRouter } from 'next/navigation'

const MenuItem = ({ mn }) => {
  return (
    <div className='cursor-pointer hover:text-bordo transition-colors'>
      {mn.name}
    </div>
  )
}

const Header = () => {
  const [keyword, setKeyword] = React.useState(""); 
  const router = useRouter();
  const menu = [
    {
      name: "About",
      url: "/about"
    },
    {
      name: "Sign In",
      url: "/login"
    }
  ]

    const searchFunc = (e) => {
    // Sadece Enter'a basıldığında ve boş değilse çalışır
    if (e.key === "Enter" && keyword.length >= 3) {
      router.push(`/search/${keyword}`); // Arama sayfasına yönlendir
      setKeyword(""); // Arama yaptıktan sonra inputu temizle (opsiyonel)
    }
  }
    
  return (
    <div className='flex items-center gap-7 h-20 p-5'>
      <div className='bg-red rounded-lg p-3 text-2xl font-bold'>MovieApp</div>
      <div className='flex flex-1 items-center gap-2 border p-3 rounded-lg'>
        <input onKeyDown={searchFunc} onChange={(e) => setKeyword(e.target.value)} placeholder='Film Ara...' className='outline-none flex-1 bg-transparent' type="text" value={keyword} />
        <BiSearch size={25}/>
      </div>
      <ThemeComp />
    {
    menu.map((mn, i) => (
        <MenuItem mn={mn} key={i} />

  
    ))}

    </div>
  )
}

export default Header