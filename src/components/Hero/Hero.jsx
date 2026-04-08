export default function Hero() {
  return (
    <div className="relative h-[400px] flex items-center justify-center bg-gradient-to-r from-black to-slate-800 text-white">
      <div className="text-center px-4">
        <h2 className="text-5xl font-extrabold mb-4">Interstellar</h2>
        <p className="max-w-xl text-slate-300 mb-6">
          A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.
        </p>
        <button className="bg-red-600 hover:bg-red-700 px-6 py-2 rounded font-bold transition">
          Watch Now
        </button>
      </div>
    </div>
  );
}