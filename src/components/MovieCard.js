import Link from 'next/link';

export default function MovieCard({ movie }) {
  return (
    <Link href={`/movie/${movie.id}`} className="border p-2 rounded hover:shadow-lg transition">
      <img 
        src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} 
        alt={movie.title} 
        className="rounded"
      />
      <h2 className="mt-2 font-medium">{movie.title}</h2>
      <p className="text-sm text-gray-500">{movie.release_date}</p>
    </Link>
  );
}