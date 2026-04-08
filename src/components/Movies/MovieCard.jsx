export default function MovieCard({ title, year, genre }) {
  return (
    <div className="bg-slate-800 rounded-lg overflow-hidden shadow-lg hover:scale-105 transition-transform duration-300">
      <div className="h-64 bg-slate-700 flex items-center justify-center text-slate-500">
        Image Placeholder
      </div>
      <div className="p-4">
        <h3 className="font-bold text-white truncate">{title}</h3>
        <p className="text-sm text-slate-400">{year} • {genre}</p>
      </div>
    </div>
  );
}