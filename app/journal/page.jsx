"use client";

import { useEffect, useState } from "react";
import { getPlayerJournal } from "../../lib/api";

export default function JournalPage() {
  const [journalData, setJournalData] = useState({ match_logs: [], reviews: [] });
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("matches");

  useEffect(() => {
    async function loadJournal() {
      const data = await getPlayerJournal();
      if (!data?.error) {
        setJournalData(data);
      }
      setLoading(false);
    }
    loadJournal();
  }, []);

  const formatDate = (dateStr) => {
    try {
      return new Date(dateStr).toLocaleDateString([], { 
        year: 'numeric', month: 'short', day: 'numeric' 
      });
    } catch {
      return dateStr;
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-4xl font-bold bg-gradient-to-r from-brand-500 to-accent-500 bg-clip-text text-transparent">
          Player Journal
        </h1>
        <p className="text-foreground/60 mt-2 text-lg">
          Your match history and arena reviews from CouchDB
        </p>
      </div>

      <div className="flex p-1 bg-slate-100 dark:bg-slate-800 rounded-xl w-fit">
        <button 
          onClick={() => setActiveTab("matches")}
          className={`px-6 py-2.5 rounded-lg text-sm font-medium transition-all ${
            activeTab === "matches" 
              ? "bg-white dark:bg-slate-900 shadow-sm text-brand-600 dark:text-brand-400" 
              : "text-foreground/60 hover:text-foreground"
          }`}
        >
          Match History
        </button>
        <button 
          onClick={() => setActiveTab("reviews")}
          className={`px-6 py-2.5 rounded-lg text-sm font-medium transition-all ${
            activeTab === "reviews" 
              ? "bg-white dark:bg-slate-900 shadow-sm text-brand-600 dark:text-brand-400" 
              : "text-foreground/60 hover:text-foreground"
          }`}
        >
          My Reviews
        </button>
      </div>

      {loading ? (
        <div className="space-y-4 animate-pulse">
          <div className="h-24 rounded-2xl bg-slate-200 dark:bg-slate-800" />
          <div className="h-24 rounded-2xl bg-slate-200 dark:bg-slate-800" />
        </div>
      ) : activeTab === "matches" ? (
        <div className="space-y-4 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-brand-500 before:via-accent-500 before:to-transparent">
          {journalData.match_logs?.length === 0 ? (
            <div className="text-center py-12 glass rounded-2xl relative z-10 bg-card-bg">
              <p className="text-foreground/60">No match logs found.</p>
            </div>
          ) : (
            journalData.match_logs.map((log, idx) => (
              <div key={idx} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                {/* Timeline dot */}
                <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-card-bg bg-brand-500 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10" />
                
                {/* Content */}
                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] card p-5 hover:scale-[1.02] transition-transform">
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-sm font-bold text-brand-500">{formatDate(log.date)}</span>
                    <span className="text-xs px-2 py-1 rounded-md bg-slate-100 dark:bg-slate-800 font-medium">Arena: {log.arena_id}</span>
                  </div>
                  
                  <div className="flex items-center gap-4 mb-4">
                    <div className="flex-1 text-center p-3 rounded-lg bg-slate-50 dark:bg-slate-900/50">
                      <p className="font-bold text-lg">{log.player1_id}</p>
                    </div>
                    <div className="text-sm font-bold text-foreground/40 text-center">VS</div>
                    <div className="flex-1 text-center p-3 rounded-lg bg-slate-50 dark:bg-slate-900/50">
                      <p className="font-bold text-lg">{log.player2_id}</p>
                    </div>
                  </div>
                  
                  <div className="flex justify-between items-center pt-3 border-t border-card-border">
                    <p className="text-sm">
                      <span className="text-foreground/60">Winner:</span> <span className="font-bold text-emerald-500">{log.winner_id}</span>
                    </p>
                    <p className="text-sm font-mono bg-slate-100 dark:bg-slate-800 px-3 py-1 rounded">
                      Score: {log.score}
                    </p>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {journalData.reviews?.length === 0 ? (
            <div className="col-span-full text-center py-12 glass rounded-2xl">
              <p className="text-foreground/60">No reviews found.</p>
            </div>
          ) : (
            journalData.reviews.map((review, idx) => (
              <div key={idx} className="card p-6 relative">
                <div className="absolute top-6 right-6 text-2xl text-accent-400/20">
                  <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24"><path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" /></svg>
                </div>
                
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex text-amber-400">
                    {[1,2,3,4,5].map(star => (
                      <svg key={star} className={`w-5 h-5 ${star <= review.rating ? 'text-amber-400' : 'text-slate-300 dark:text-slate-700'}`} fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <span className="text-xs font-medium px-2 py-1 bg-slate-100 dark:bg-slate-800 rounded">Arena: {review.arena_id}</span>
                </div>
                
                <p className="text-foreground/80 mb-4">{review.comment}</p>
                <p className="text-xs text-foreground/50">{formatDate(review.date)}</p>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
