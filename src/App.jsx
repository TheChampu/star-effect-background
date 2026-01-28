import Stars from './Stars';

function App() {
  return (
    <div className="relative min-h-screen flex flex-col items-center">
      <Stars />
      
      {/* Navbar */}
      <nav className="w-full max-w-6xl flex justify-between items-center p-8 z-10">
        <div className="text-xl font-bold tracking-widest">SPACEEDU</div>
        <div className="flex gap-8 text-sm uppercase tracking-widest opacity-70">
          <a href="#">Planets</a>
          <a href="#">Trailer</a>
          <a href="#">Tickets</a>
          <a href="#">Blog</a>
        </div>
        <button className="border border-white px-6 py-2 rounded-full hover:bg-white hover:text-black transition">Enroll</button>
      </nav>

      {/* Hero Section */}
      <main className="flex flex-col items-center text-center mt-20 z-10 px-4">
        <span className="uppercase tracking-[0.5em] text-sm opacity-60 mb-4">Planet</span>
        <h1 className="text-8xl font-light tracking-tighter mb-8">EARTH</h1>
        <p className="max-w-md opacity-70 leading-relaxed mb-10">
          Learn more about this fascinating miracle that we call our home, Planet Earth. 
          Course enrollment alerts today.
        </p>
        <button className="bg-white text-black font-semibold px-10 py-4 rounded-full uppercase text-xs tracking-widest hover:scale-105 transition-transform">
          Get Started
        </button>
      </main>

      {/* Planet Navigation Footer */}
      <div className="absolute bottom-10 w-full flex justify-between px-20 items-center opacity-50 text-xs tracking-widest uppercase">
        <span>Venus</span>
        <div className="w-10 h-10 border border-white rounded-full flex items-center justify-center">↓</div>
        <span>Mars</span>
      </div>
    </div>
  );
}

export default App;