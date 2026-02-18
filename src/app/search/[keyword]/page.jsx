import React from 'react'
import Movies from '../../../components/Movies.jsx';

const Page = async ({ params }) => {
    // Next.js 13+ ve 15 sürümlerinde params asenkron bir nesnedir, await ile açılmalıdır
    const { keyword } = await params;

    const res = await fetch(
        `https://api.themoviedb.org/3/search/movie?api_key=b37c04a4e6a0f68c76efea44c1f4c273&language=en-US&query=${keyword}&page=1&include_adult=false`
    );
    const data = await res.json();

    return (
        <div>
            {
                !data?.results || data?.results.length === 0 ? (
                    <div className="p-10 text-center text-2xl">Aranılan film bulunamadı.</div>
                ) : (
                    /* Düzenleme: flex yapısı ekleyerek filmleri yan yana diziyoruz */
                    <div className="flex items-center justify-center flex-wrap gap-3 p-5">
                        {data?.results?.map((dt, i) => (
                            <Movies key={dt.id || i} dt={dt} />
                        ))}
                    </div>
                )
            }
        </div>
    )
}

export default Page