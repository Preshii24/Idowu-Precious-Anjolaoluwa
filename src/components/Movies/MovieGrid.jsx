// import MovieCard from "./MovieCard";

// const movieData = [
//   { id: 1, title: "The Dark Knight", year: "2008", genre: "Action" },
//   { id: 2, title: "Inception", year: "2010", genre: "Sci-Fi" },
//   { id: 3, title: "Pulp Fiction", year: "1994", genre: "Crime" },
//   { id: 4, title: "The Matrix", year: "1999", genre: "Action" },
// ];

// export default function MovieGrid() {
//   return (
//     <section className="p-8 bg-slate-900">
//       <h2 className="text-2xl font-bold text-white mb-6">Popular Movies</h2>
//       <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
//         {movieData.map((movie) => (
//           <MovieCard key={movie.id} {...movie} />
//         ))}
//       </div>
//     </section>
//   );
// }
import MovieCard from "./MovieCard";

const movieData = [
  { 
    id: 1, 
    title: "The Dark Knight", 
    year: "2008", 
    genre: "Action", 
    image: "src/components/public/Screenshot_20260209_001707_Chrome.jpg" 
  },
  { 
    id: 2, 
    title: "Inception", 
    year: "2010", 
    genre: "Sci-Fi",
    image: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&q=80&w=500" 
  },
  { 
    id: 3, 
    title: "Pulp Fiction", 
    year: "1994", 
    genre: "Crime", 
    image: "https://images.unsplash.com/photo-1594909122845-11baa439b7bf?auto=format&fit=crop&q=80&w=500" 
  },
  { 
    id: 4, 
    title: "The Matrix", 
    year: "1999", 
    genre: "Action", 
    image: "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?auto=format&fit=crop&q=80&w=500" 
  },
];

export default function MovieGrid() {
  return (
    <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
      {movieData.map((movie) => (
        <MovieCard key={movie.id} {...movie} />
      ))}
    </section>
  );
}