import React from 'react'
import './head.jsx'
import Movies from '../components/Movies.jsx';


const Page = async ({ searchParams }) => {
    // searchParams bir Promise olabilir, bu yüzden güvenli erişim sağlıyoruz
    const params = await searchParams;
    const genre = params.genre;

    // TMDB API URL'ini genre parametresine göre dinamikleştiriyoruz
    // Eğer genre yoksa trending, varsa movie/{genre} endpoint'ine gider
    const res = await fetch(
        `https://api.themoviedb.org/3/${
            genre ? "movie/" + genre : "trending/all/day"
        }?api_key=b37c04a4e6a0f68c76efea44c1f4c273&language=en-US&page=1`,
        { next: { revalidate: 10000 } }
    );

    const data = await res.json();

    return (
        <div 
            // key={genre} ekleyerek URL her değiştiğinde React'ın bu div'i 
            // tamamen yeniden oluşturmasını (re-render) sağlıyoruz.
            key={genre || 'default'} 
            className="flex items-center justify-center flex-wrap gap-3 p-5"
        >
            {data?.results?.map((dt, i) => (
                <Movies key={dt.id || i} dt={dt} />
            ))}
        </div>
    );
}

export default Page;