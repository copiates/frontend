"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { getArenaSlots, createBooking } from "../../../../lib/api";

export default function BookingPage() {
  const { id } = useParams();
  const router = useRouter();
  
  const [slots, setSlots] = useState([]);
  const [loading, setLoading] = useState(true);
  const [bookingSlot, setBookingSlot] = useState(null);
  const [bookingLoading, setBookingLoading] = useState(false);
  const [message, setMessage] = useState(null);

  useEffect(() => {
    async function loadSlots() {
      const data = await getArenaSlots(id);
      if (!data?.error) {
        setSlots(data);
      }
      setLoading(false);
    }
    if (id) loadSlots();
  }, [id]);

  const handleBook = async (slotId) => {
    setBookingLoading(true);
    setBookingSlot(slotId);
    setMessage(null);

    const res = await createBooking({ slot_id: slotId });
    if (res?.error) {
      setMessage({ type: "error", text: res.error });
    } else {
      setMessage({ type: "success", text: "Successfully booked!" });
      // Remove slot or mark as booked
      setSlots(slots.map(s => s.slotId === slotId ? { ...s, status: "booked" } : s));
    }
    
    setBookingLoading(false);
    setBookingSlot(null);
  };

  const availableSlots = slots.filter(s => s.status === "available" || s.status === null);
  const bookedSlots = slots.filter(s => s.status === "booked");

  const formatTime = (isoStr) => {
    try {
      const d = new Date(isoStr);
      return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    } catch (e) {
      return String(isoStr);
    }
  };

  const formatDate = (isoStr) => {
    try {
      const d = new Date(isoStr);
      return d.toLocaleDateString([], { weekday: 'short', month: 'short', day: 'numeric' });
    } catch (e) {
      return "";
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <button onClick={() => router.back()} className="text-sm font-medium text-brand-600 hover:text-brand-500 mb-4 inline-flex items-center">
          &larr; Back to Arenas
        </button>
        <h1 className="text-3xl font-bold">Book a Court</h1>
      </div>

      {message && (
        <div className={`p-4 rounded-xl text-sm font-medium border ${
          message.type === 'success' 
            ? 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-900/30 dark:text-emerald-400 dark:border-emerald-800'
            : 'bg-red-50 text-red-700 border-red-200 dark:bg-red-900/30 dark:text-red-400 dark:border-red-800'
        }`}>
          {message.text}
        </div>
      )}

      {loading ? (
        <div className="animate-pulse space-y-4">
          <div className="h-20 bg-slate-200 dark:bg-slate-800 rounded-xl" />
          <div className="h-20 bg-slate-200 dark:bg-slate-800 rounded-xl" />
        </div>
      ) : availableSlots.length === 0 ? (
        <div className="text-center py-12 glass rounded-2xl">
          <p className="text-lg font-medium text-foreground/60">No available slots for this arena.</p>
        </div>
      ) : (
        <div className="space-y-6">
          <h2 className="text-xl font-semibold border-b border-card-border pb-2">Available Time Slots</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {availableSlots.map(slot => (
              <div key={slot.slotId} className="card p-5 flex justify-between items-center group">
                <div>
                  <h3 className="font-bold text-lg">{slot.courtName}</h3>
                  <p className="text-sm text-foreground/60 flex items-center gap-2 mt-1">
                    <span className="inline-block w-2 h-2 rounded-full bg-emerald-500" />
                    {formatDate(slot.startsAt)} • {formatTime(slot.startsAt)} - {formatTime(slot.endsAt)}
                  </p>
                  <p className="text-xs font-medium mt-2 px-2 py-1 bg-slate-100 dark:bg-slate-800 inline-block rounded">
                    {slot.surface} • ₹{slot.priceCents / 100}
                  </p>
                </div>
                <button
                  onClick={() => handleBook(slot.slotId)}
                  disabled={bookingLoading}
                  className="px-5 py-2.5 rounded-xl bg-foreground text-background font-medium hover:scale-105 active:scale-95 transition-all disabled:opacity-50 disabled:hover:scale-100"
                >
                  {bookingLoading && bookingSlot === slot.slotId ? "..." : "Book"}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {bookedSlots.length > 0 && (
        <div className="space-y-6 opacity-70 mt-12 pt-8 border-t border-card-border">
          <h2 className="text-xl font-semibold">Booked Time Slots</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {bookedSlots.map(slot => (
              <div key={slot.slotId} className="card p-5 flex justify-between items-center bg-slate-50 dark:bg-slate-900/50">
                <div>
                  <h3 className="font-bold text-lg">{slot.courtName}</h3>
                  <p className="text-sm text-foreground/60 flex items-center gap-2 mt-1">
                    <span className="inline-block w-2 h-2 rounded-full bg-red-500" />
                    {formatDate(slot.startsAt)} • {formatTime(slot.startsAt)} - {formatTime(slot.endsAt)}
                  </p>
                </div>
                <span className="px-3 py-1 rounded-md text-xs font-bold uppercase tracking-wider bg-slate-200 dark:bg-slate-800 text-slate-500">
                  Booked
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
