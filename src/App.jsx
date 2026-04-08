import Navbar from "./components/Layout/Navbar";
import Hero from "./components/Hero/Hero";
import MovieGrid from "./components/Movies/MovieGrid";
import Footer from "./components/Footer/Footer"; // New Import

function App() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-900">
      <Navbar />
      
      {/* Main content expands to push footer down */}
      <main className="flex-grow">
        <Hero />
        <MovieGrid />
      </main>

      <Footer />
    </div>
  );
}

export default App;