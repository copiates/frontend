import Link from "next/link";

export default function Home() {
  return (
    <div className="space-y-16 py-8">
      {/* Hero Section */}
      <section className="text-center space-y-6 max-w-3xl mx-auto">
        <h1 className="text-5xl md:text-7xl font-black tracking-tight">
          Your Game,{" "}
          <span className="bg-gradient-to-r from-brand-500 to-accent-500 bg-clip-text text-transparent">
            Your Rules
          </span>
        </h1>
        <p className="text-lg md:text-xl text-foreground/60 leading-relaxed max-w-2xl mx-auto">
          Playoo is the ultimate sports network. Book premium courts, match with players of your skill level, and log your journey.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <Link 
            href="/arenas" 
            className="w-full sm:w-auto px-8 py-4 bg-brand-600 hover:bg-brand-500 text-white rounded-full font-bold text-lg shadow-xl shadow-brand-500/20 transition-all hover:-translate-y-1 active:translate-y-0"
          >
            Find a Court
          </Link>
          <Link 
            href="/matchmaking" 
            className="w-full sm:w-auto px-8 py-4 bg-white dark:bg-slate-900 border border-card-border hover:border-brand-500 text-foreground rounded-full font-bold text-lg shadow-sm transition-all hover:-translate-y-1 active:translate-y-0"
          >
            Match Players
          </Link>
        </div>
      </section>

      {/* Features Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-8">
        <Link href="/arenas" className="group">
          <div className="card p-8 h-full glass hover:scale-[1.02] transition-transform">
            <div className="w-14 h-14 bg-brand-100 dark:bg-brand-900/30 text-brand-600 dark:text-brand-400 rounded-2xl flex items-center justify-center text-2xl mb-6">
              🏟️
            </div>
            <h3 className="text-2xl font-bold mb-3 group-hover:text-brand-500 transition-colors">Book Arenas</h3>
            <p className="text-foreground/60">
              Browse top-tier sports facilities, view available time slots, and instantly secure your court.
            </p>
          </div>
        </Link>
        
        <Link href="/matchmaking" className="group">
          <div className="card p-8 h-full glass hover:scale-[1.02] transition-transform">
            <div className="w-14 h-14 bg-accent-100 dark:bg-accent-900/30 text-accent-600 dark:text-accent-400 rounded-2xl flex items-center justify-center text-2xl mb-6">
              🤝
            </div>
            <h3 className="text-2xl font-bold mb-3 group-hover:text-accent-500 transition-colors">Smart Matchmaking</h3>
            <p className="text-foreground/60">
              Powered by a graph engine, find opponents perfectly matched to your ELO score and skill level.
            </p>
          </div>
        </Link>
        
        <Link href="/journal" className="group">
          <div className="card p-8 h-full glass hover:scale-[1.02] transition-transform">
            <div className="w-14 h-14 bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400 rounded-2xl flex items-center justify-center text-2xl mb-6">
              📊
            </div>
            <h3 className="text-2xl font-bold mb-3 group-hover:text-amber-500 transition-colors">Player Journal</h3>
            <p className="text-foreground/60">
              Log your match results, track your wins, and review the arenas you've played at.
            </p>
          </div>
        </Link>
      </section>

      {/* Decorative background elements */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-brand-500/10 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-accent-500/10 blur-[120px]" />
      </div>
    </div>
  );
}
