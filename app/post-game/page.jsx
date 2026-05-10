"use client";

import { useState } from "react";
import { logMatch, submitReview } from "../../lib/api";

export default function PostGamePage() {
  const [activeTab, setActiveTab] = useState("match");
  
  // Match Form State
  const [matchData, setMatchData] = useState({
    player1_id: "u1", // Hardcoded default for demo
    player2_id: "",
    arena_id: "",
    score: "",
    winner_id: "",
    date: new Date().toISOString().split('T')[0]
  });
  
  // Review Form State
  const [reviewData, setReviewData] = useState({
    arena_id: "",
    rating: 5,
    comment: "",
    date: new Date().toISOString().split('T')[0]
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);

  const handleMatchSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);
    
    // Add unique ID
    const fullMatchData = {
      ...matchData,
      match_id: `m_${Date.now()}`
    };

    const res = await logMatch(fullMatchData);
    if (res?.error) {
      setMessage({ type: "error", text: res.error });
    } else {
      setMessage({ type: "success", text: "Match logged successfully!" });
      setMatchData({ ...matchData, player2_id: "", score: "", winner_id: "" });
    }
    setLoading(false);
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);
    
    // Include user id
    const fullReviewData = {
      ...reviewData,
      player_id: "u1" // Hardcoded for demo
    };

    const res = await submitReview(fullReviewData);
    if (res?.error) {
      setMessage({ type: "error", text: res.error });
    } else {
      setMessage({ type: "success", text: "Review submitted successfully!" });
      setReviewData({ ...reviewData, comment: "", rating: 5 });
    }
    setLoading(false);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-brand-500 to-accent-500 bg-clip-text text-transparent">
          Post-Game Report
        </h1>
        <p className="text-foreground/60 mt-2 text-lg">
          Log your match results or review an arena
        </p>
      </div>

      <div className="flex p-1 bg-slate-100 dark:bg-slate-800 rounded-xl mb-8">
        <button 
          onClick={() => { setActiveTab("match"); setMessage(null); }}
          className={`flex-1 py-3 rounded-lg text-sm font-bold transition-all ${
            activeTab === "match" 
              ? "bg-white dark:bg-slate-900 shadow-sm text-brand-600 dark:text-brand-400" 
              : "text-foreground/60 hover:text-foreground"
          }`}
        >
          Log Match Result
        </button>
        <button 
          onClick={() => { setActiveTab("review"); setMessage(null); }}
          className={`flex-1 py-3 rounded-lg text-sm font-bold transition-all ${
            activeTab === "review" 
              ? "bg-white dark:bg-slate-900 shadow-sm text-brand-600 dark:text-brand-400" 
              : "text-foreground/60 hover:text-foreground"
          }`}
        >
          Submit Arena Review
        </button>
      </div>

      {message && (
        <div className={`p-4 rounded-xl text-sm font-medium border mb-6 ${
          message.type === 'success' 
            ? 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-900/30 dark:text-emerald-400 dark:border-emerald-800'
            : 'bg-red-50 text-red-700 border-red-200 dark:bg-red-900/30 dark:text-red-400 dark:border-red-800'
        }`}>
          {message.text}
        </div>
      )}

      <div className="card p-6 md:p-8 glass">
        {activeTab === "match" ? (
          <form onSubmit={handleMatchSubmit} className="space-y-5">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1.5">My Player ID</label>
                <input 
                  value={matchData.player1_id} 
                  disabled
                  className="w-full px-4 py-2.5 rounded-xl border border-card-border bg-slate-50 dark:bg-slate-800 opacity-70"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5">Opponent ID</label>
                <input 
                  value={matchData.player2_id}
                  onChange={(e) => setMatchData({...matchData, player2_id: e.target.value})}
                  className="w-full px-4 py-2.5 rounded-xl border border-card-border bg-white dark:bg-slate-900 focus:ring-2 focus:ring-brand-500/50 outline-none"
                  placeholder="e.g. u2"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1.5">Arena ID</label>
              <input 
                value={matchData.arena_id}
                onChange={(e) => setMatchData({...matchData, arena_id: e.target.value})}
                className="w-full px-4 py-2.5 rounded-xl border border-card-border bg-white dark:bg-slate-900 focus:ring-2 focus:ring-brand-500/50 outline-none"
                placeholder="e.g. a1"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1.5">Winner ID</label>
                <input 
                  value={matchData.winner_id}
                  onChange={(e) => setMatchData({...matchData, winner_id: e.target.value})}
                  className="w-full px-4 py-2.5 rounded-xl border border-card-border bg-white dark:bg-slate-900 focus:ring-2 focus:ring-brand-500/50 outline-none"
                  placeholder="e.g. u1"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5">Score</label>
                <input 
                  value={matchData.score}
                  onChange={(e) => setMatchData({...matchData, score: e.target.value})}
                  className="w-full px-4 py-2.5 rounded-xl border border-card-border bg-white dark:bg-slate-900 focus:ring-2 focus:ring-brand-500/50 outline-none"
                  placeholder="e.g. 21-18, 21-15"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1.5">Date</label>
              <input 
                type="date"
                value={matchData.date}
                onChange={(e) => setMatchData({...matchData, date: e.target.value})}
                className="w-full px-4 py-2.5 rounded-xl border border-card-border bg-white dark:bg-slate-900 focus:ring-2 focus:ring-brand-500/50 outline-none"
                required
              />
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="w-full py-3.5 mt-4 bg-gradient-to-r from-brand-600 to-brand-500 text-white rounded-xl font-bold shadow-lg shadow-brand-500/30 hover:shadow-brand-500/50 hover:-translate-y-0.5 active:translate-y-0 transition-all disabled:opacity-70"
            >
              {loading ? "Saving..." : "Log Match Data"}
            </button>
          </form>
        ) : (
          <form onSubmit={handleReviewSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium mb-1.5">Arena ID</label>
              <input 
                value={reviewData.arena_id}
                onChange={(e) => setReviewData({...reviewData, arena_id: e.target.value})}
                className="w-full px-4 py-2.5 rounded-xl border border-card-border bg-white dark:bg-slate-900 focus:ring-2 focus:ring-accent-500/50 outline-none"
                placeholder="e.g. a1"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Rating</label>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map(star => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setReviewData({...reviewData, rating: star})}
                    className="p-1 transition-transform hover:scale-110 focus:outline-none"
                  >
                    <svg 
                      className={`w-10 h-10 ${star <= reviewData.rating ? 'text-amber-400' : 'text-slate-200 dark:text-slate-700'}`} 
                      fill="currentColor" 
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1.5">Review Comment</label>
              <textarea 
                value={reviewData.comment}
                onChange={(e) => setReviewData({...reviewData, comment: e.target.value})}
                className="w-full px-4 py-3 rounded-xl border border-card-border bg-white dark:bg-slate-900 focus:ring-2 focus:ring-accent-500/50 outline-none min-h-[120px] resize-y"
                placeholder="How were the courts? Was the lighting good?"
                required
              />
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="w-full py-3.5 mt-4 bg-gradient-to-r from-accent-600 to-accent-500 text-white rounded-xl font-bold shadow-lg shadow-accent-500/30 hover:shadow-accent-500/50 hover:-translate-y-0.5 active:translate-y-0 transition-all disabled:opacity-70"
            >
              {loading ? "Submitting..." : "Publish Review"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
