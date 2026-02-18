"use client"
import React from 'react'
import Image from 'next/image'
import { useRouter } from 'next/navigation'



const Movies = ({dt}) => {

    const router = useRouter();

    console.log(dt, "dt")

    return (

        <div onClick={()=> router.push((`/movie/${dt?.id}`))} className='w-full sm:w-[350px] md:w-[400px] relative cursor-pointer imgContainer'>

            <Image width={400} height={300} src={`https://image.tmdb.org/t/p/original/${dt?.backdrop_path || dt?.poster_path}`} />

            <div className='absolute bottom-0 p-3 w-full h-full flex flex-col justify-end opacity-0 hover:opacity-100 transition-opacity bg-gradient-to-t from-black/80 to-transparent text-white'>

                <div className='text-2xl font-bold'>{dt.title}</div>

                <div>{dt.vote_average} - {dt.vote_average}</div>

            </div>

        </div>

    )

}



export default Movies