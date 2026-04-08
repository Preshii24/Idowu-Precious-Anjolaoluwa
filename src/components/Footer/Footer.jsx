export default function Footer() {
  return (
    <footer className="bg-black text-slate-400 py-12 border-t border-slate-800">
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Brand Section */}
        <div>
          <h2 className="text-white text-xl font-bold mb-4 tracking-tighter">
            FLIX<span className="text-red-600">_NET</span>
          </h2>
          <p className="text-sm leading-relaxed">
            Your ultimate destination for the latest blockbusters and timeless classics. 
            Stream anywhere, cancel anytime.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-white font-semibold mb-4">Explore</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-red-500 transition">Action</a></li>
            <li><a href="#" className="hover:text-red-500 transition">Documentaries</a></li>
            <li><a href="#" className="hover:text-red-500 transition">Award Winners</a></li>
            <li><a href="#" className="hover:text-red-500 transition">New Releases</a></li>
          </ul>
        </div>

        {/* Newsletter / Social */}
        <div>
          <h3 className="text-white font-semibold mb-4">Stay Updated</h3>
          <div className="flex gap-2">
            <input 
              type="email" 
              placeholder="Enter email" 
              className="bg-slate-800 border border-slate-700 px-3 py-2 rounded text-sm w-full focus:outline-none focus:border-red-600"
            />
            <button className="bg-red-600 text-white px-4 py-2 rounded text-sm font-bold hover:bg-red-700">
              Join
            </button>
          </div>
        </div>
      </div>

      <div className="mt-12 text-center text-xs border-t border-slate-800 pt-8">
        <p>&copy; 2026 FLIX_NET. All rights reserved. Built with React & Tailwind.</p>
      </div>
    </footer>
  );
}