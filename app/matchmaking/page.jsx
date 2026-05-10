"use client";

import { useEffect, useState } from "react";
import { getMatchmaking } from "../../lib/api";

export default function MatchmakingPage() {
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadMatchmaking() {
      const data = await getMatchmaking();
      if (!data?.error && Array.isArray(data)) {
        setMatches(data);
      }
      setLoading(false);
    }
    loadMatchmaking();
  }, []);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold bg-gradient-to-r from-brand-500 to-accent-500 bg-clip-text text-transparent">
          Find Your Match
        </h1>
        <p className="text-foreground/60 mt-2 text-lg">
          Players with similar skill levels based on our Neo4j recommendation engine
        </p>
      </div>

      {loading ? (
        <div className="space-y-4 animate-pulse">
          {[1, 2, 3].map(i => (
            <div key={i} className="h-24 rounded-2xl bg-slate-200 dark:bg-slate-800" />
          ))}
        </div>
      ) : matches.length === 0 ? (
        <div className="text-center py-16 glass rounded-2xl">
          <div className="w-20 h-20 mx-auto bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mb-4">
            <span className="text-3xl">🏓</span>
          </div>
          <h3 className="text-xl font-bold mb-2">No matches found</h3>
          <p className="text-foreground/60">Play more games to get better recommendations!</p>
        </div>
      ) : (
        <div className="grid gap-6">
          {matches.map((match, idx) => (
            <div key={idx} className="card p-6 flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden group">
              {/* Background gradient effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-brand-500/5 to-accent-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="flex items-center gap-6 relative z-10 w-full md:w-auto">
                <div className="flex -space-x-4">
                  <div className="w-16 h-16 rounded-full border-4 border-card-bg bg-gradient-to-br from-brand-400 to-brand-600 flex items-center justify-center text-white font-bold text-xl shadow-md">
                    {match.player1?.[0]?.toUpperCase()}
                  </div>
                  <div className="w-16 h-16 rounded-full border-4 border-card-bg bg-gradient-to-br from-accent-400 to-accent-600 flex items-center justify-center text-white font-bold text-xl shadow-md">
                    {match.player2?.[0]?.toUpperCase()}
                  </div>
                </div>
                
                <div>
                  <div className="flex items-center gap-3">
                    <h3 className="text-xl font-bold">{match.player1} <span className="text-foreground/40 font-normal">vs</span> {match.player2}</h3>
                  </div>
                  <div className="flex items-center gap-3 mt-1 text-sm">
                    <span className="px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-800 font-medium">
                      {match.sport}
                    </span>
                    {match.location && (
                      <span className="text-foreground/60">📍 {match.location}</span>
                    )}
                  </div>
                </div>
              </div>
              
              <div className="flex items-center gap-4 w-full md:w-auto relative z-10">
                <div className="text-right">
                  <p className="text-sm text-foreground/60 mb-1">Skill Match</p>
                  <div className="flex items-center justify-end gap-2">
                    <span className="font-mono font-bold text-emerald-500 dark:text-emerald-400">
                      {match.eloDelta <= 20 ? "99%" : match.eloDelta <= 50 ? "95%" : match.eloDelta <= 80 ? "85%" : "70%"}
                    </span>
                    <div className="w-24 h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-emerald-500 rounded-full" 
                        style={{ width: match.eloDelta <= 20 ? '99%' : match.eloDelta <= 50 ? '95%' : match.eloDelta <= 80 ? '85%' : '70%' }}
                      />
                    </div>
                  </div>
                </div>
                
                <button className="px-6 py-3 rounded-xl bg-foreground text-background font-medium hover:-translate-y-0.5 active:translate-y-0 transition-all ml-4">
                  Challenge
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
