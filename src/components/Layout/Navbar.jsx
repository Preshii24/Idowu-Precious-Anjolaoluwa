// import { useState } from 'react';

// export default function Navbar() {
//   const [isOpen, setIsOpen] = useState(false);

//   return (
//     <nav className="bg-slate-900 text-white sticky top-0 z-50 shadow-2xl">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex justify-between items-center h-16">
          
//           {/* Logo */}
//           <div className="flex-shrink-0 flex items-center">
//             <h1 className="text-2xl font-bold text-red-600 tracking-tighter cursor-pointer">
//               FLIX_NET
//             </h1>
//           </div>

//           {/* Desktop Menu (Hidden on mobile) */}
//           <div className="hidden md:flex space-x-8 items-center">
//             <a href="#" className="hover:text-red-500 transition font-medium">Home</a>
//             <a href="#" className="hover:text-red-500 transition font-medium">Trending</a>
//             <a href="#" className="hover:text-red-500 transition font-medium">My List</a>
//             <button className="bg-red-600 px-4 py-1.5 rounded text-sm font-bold hover:bg-red-700">
//               Sign In
//             </button>
//           </div>

//           {/* Burger Button (Hidden on desktop) */}
//           <div className="md:hidden flex items-center">
//             <button 
//               onClick={() => setIsOpen(!isOpen)}
//               className="text-slate-300 hover:text-white focus:outline-none p-2"
//             >
//               {/* This SVG changes shape based on the 'isOpen' state */}
//               <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                 {isOpen ? (
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
//                 ) : (
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
//                 )}
//               </svg>
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* Mobile Menu (Animated Slide-down) */}
//       <div className={`${isOpen ? 'block' : 'hidden'} md:hidden bg-slate-800 border-t border-slate-700`}>
//         <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
//           <a href="#" className="block px-3 py-2 rounded-md text-base font-medium hover:bg-slate-700 hover:text-red-500">Home</a>
//           <a href="#" className="block px-3 py-2 rounded-md text-base font-medium hover:bg-slate-700 hover:text-red-500">Trending</a>
//           <a href="#" className="block px-3 py-2 rounded-md text-base font-medium hover:bg-slate-700 hover:text-red-500">My List</a>
//           <div className="pt-4 pb-2 border-t border-slate-700">
//             <button className="w-full bg-red-600 text-white px-3 py-2 rounded-md font-bold">
//               Sign In
//             </button>
//           </div>
//         </div>
//       </div>
//     </nav>
//   );
// }

import { useState } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-black/95 text-white sticky top-0 z-50 border-b border-slate-800 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-center h-20">
          
          {/* Logo - Always on the left */}
          <div className="flex items-center">
            <h1 className="text-3xl font-extrabold text-red-600 tracking-tighter uppercase">
              Flix<span className="text-white">_Net</span>
            </h1>
          </div>

          {/* Global Burger Button - Visible on ALL screens */}
          <div className="flex items-center">
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="group flex items-center gap-2 text-slate-300 hover:text-white transition-all p-2 rounded-lg bg-slate-900/50 border border-slate-700"
              aria-label="Toggle Menu"
            >
              <span className="text-xs font-bold uppercase tracking-widest hidden sm:block">
                {isOpen ? 'Close' : 'Menu'}
              </span>
              <svg className="h-7 w-7 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Full-Width Menu List */}
      <div 
        className={`overflow-hidden transition-all duration-500 ease-in-out bg-slate-900 shadow-2xl ${
          isOpen ? 'max-h-[400px] border-b border-red-600/50' : 'max-h-0'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 py-8 grid grid-cols-1 sm:grid-cols-2 gap-8 items-center">
          
          {/* Main Links */}
          <ul className="space-y-4">
            <li>
              <a href="#" className="flex items-center gap-3 text-xl font-semibold hover:text-red-500 transition group">
                <span className="h-1 w-0 bg-red-600 group-hover:w-4 transition-all"></span>
                Home
              </a>
            </li>
            <li>
              <a href="#" className="flex items-center gap-3 text-xl font-semibold hover:text-red-500 transition group">
                <span className="h-1 w-0 bg-red-600 group-hover:w-4 transition-all"></span>
                Trending
              </a>
            </li>
            <li>
              <a href="#" className="flex items-center gap-3 text-xl font-semibold hover:text-red-500 transition group">
                <span className="h-1 w-0 bg-red-600 group-hover:w-4 transition-all"></span>
                My List
              </a>
            </li>
          </ul>

          {/* Secondary / Action Section */}
          <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700">
            <p className="text-slate-400 text-sm mb-4">Account access</p>
            <button className="w-full bg-red-600 text-white py-3 rounded-lg font-bold text-lg hover:bg-red-700 hover:scale-[1.02] transition transform active:scale-95">
              Sign In
            </button>
            <p className="text-center text-xs text-slate-500 mt-4 underline cursor-pointer">
              Forgot Password?
            </p>
          </div>

        </div>
      </div>
    </nav>
  );
}