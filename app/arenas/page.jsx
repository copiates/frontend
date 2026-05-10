"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getArenas } from "../../lib/api";

export default function ArenasPage() {
  const [arenas, setArenas] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadArenas() {
      const data = await getArenas();
      if (!data?.error) {
        setArenas(data);
      }
      setLoading(false);
    }
    loadArenas();
  }, []);

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-end gap-4">
        <div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-foreground to-foreground/60 bg-clip-text text-transparent">
            Explore Arenas
          </h1>
          <p className="text-foreground/60 mt-2 text-lg">
            Find the perfect court near you
          </p>
        </div>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-pulse">
          {[1, 2, 3, 4, 5, 6].map(i => (
            <div key={i} className="h-64 rounded-2xl bg-slate-200 dark:bg-slate-800" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {arenas.map(arena => (
            <Link 
              key={arena.id} 
              href={`/arenas/${arena.id}/book`}
              className="group"
            >
              <div className="card h-full flex flex-col overflow-hidden relative">
                <div className="absolute top-0 right-0 p-4 z-10">
                  <div className="flex gap-2">
                    {arena.sports?.map(sport => (
                      <span key={sport} className="px-2 py-1 text-xs font-medium bg-white/90 dark:bg-slate-900/90 backdrop-blur rounded-md shadow-sm border border-slate-200 dark:border-slate-700">
                        {sport}
                      </span>
                    ))}
                  </div>
                </div>
                
                {/* Decorative image placeholder */}
                <div className="h-48 bg-gradient-to-br from-brand-100 to-accent-100 dark:from-brand-900/40 dark:to-accent-900/40 group-hover:scale-105 transition-transform duration-500 w-full" />
                
                <div className="p-5 flex-grow flex flex-col bg-card-bg">
                  <h3 className="text-xl font-bold mb-2 group-hover:text-brand-500 transition-colors">
                    {arena.name}
                  </h3>
                  <p className="text-sm text-foreground/60 flex-grow">
                    {arena.address}
                  </p>
                  
                  <div className="mt-4 pt-4 border-t border-card-border flex items-center justify-between">
                    <span className="text-brand-600 dark:text-brand-400 font-medium text-sm group-hover:translate-x-1 transition-transform">
                      View Courts & Book &rarr;
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
