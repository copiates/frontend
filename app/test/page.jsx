"use client";

import { useEffect } from "react";

import {
  login,
  getMatchmaking,
  createBooking,
  logMatch,
  submitReview,
  getPlayerJournal
} from "../../lib/api";

export default function TestPage() {

  useEffect(() => {

    async function runTests() {

      try {

        // ---------------- LOGIN ----------------

        console.log("------ LOGIN ------");

        const loginResult = await login(
          "kirthan3@playoo.app",
          "123456789"
        );

        console.log("LOGIN RESULT:", loginResult);

        // ---------------- MATCHMAKING ----------------

        console.log("------ MATCHMAKING ------");

        const matchmaking = await getMatchmaking();

        console.log("MATCHMAKING:", matchmaking);

        // ---------------- BOOKING ----------------

        console.log("------ BOOKING ------");

        const booking = await createBooking({
          arena_id: 1,
          court_number: 2,
          date: "2026-05-10",
          start_time: "18:00"
        });

        console.log("BOOKING:", booking);

        // ---------------- MATCH LOG ----------------

        console.log("------ MATCH LOG ------");

        const matchLog = await logMatch({
          match_id: "test-123",
          score: "21-15",
          note: "good game"
        });

        console.log("MATCH LOG:", matchLog);

        // ---------------- REVIEW ----------------

        console.log("------ REVIEW ------");

        const review = await submitReview({
          arena_id: "arena-456",
          rating: 4,
          comment: "nice court"
        });

        console.log("REVIEW:", review);

        // ---------------- JOURNAL ----------------

        console.log("------ JOURNAL ------");

        const journal = await getPlayerJournal();

        console.log("JOURNAL:", journal);

      } catch (err) {

        console.error("TEST PAGE ERROR:", err);
      }
    }

    runTests();

  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>API Test Page</h1>
      <p>Open browser console (F12)</p>
    </div>
  );
}