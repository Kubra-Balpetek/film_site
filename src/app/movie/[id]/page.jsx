import React from 'react'
import Image from 'next/image';

const getMovie = async(id) => {
    const res = await fetch(
        `https://api.themoviedb.org/3/movie/${id}?api_key=b37c04a4e6a0f68c76efea44c1f4c273&language=en-US`
    );
    return await res.json();
}

const Page = async({params}) => {
    const { id } = await params;
    const movieDetail = await getMovie(id);

    return (
        <div className='relative p-7 min-h-[calc(100vh-200px)]'>

            <Image 
                fill 
                className='object-cover' 
                alt={movieDetail?.title || "Film Görseli"} 
                src={`https://image.tmdb.org/t/p/original/${movieDetail?.backdrop_path || movieDetail?.poster_path}`} 
            />
            
            <div className='absolute bottom-10 left-10 text-white z-10'>
                <h1 className='text-4xl font-bold'>{movieDetail?.title}</h1>
                <p className='w-1/2 mt-4 text-lg italic'>{movieDetail?.overview}</p>
                <div className='mt-5 bg-bordo w-fit p-2 rounded-md font-semibold'>
                    IMDB: {movieDetail?.vote_average?.toFixed(1)}
                </div>
            </div>

            <div className='absolute inset-0 bg-black/40 z-0'></div>
        </div>
    )
}

export default Page