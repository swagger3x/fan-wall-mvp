"use client";

import { useEffect, useState, useCallback } from "react";
import { subscribeToSubmissions, subscribeToStats } from "@/lib/dataService";
import { Submission, Stats } from "@/lib/types";
import PhotoGrid from "@/components/PhotoGrid";
import MeterBar from "@/components/MeterBar";
import Celebration from "@/components/Celebration";

function toggleFullscreen() {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen();
  } else {
    document.exitFullscreen();
  }
}

export default function WallPage() {
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [stats, setStats] = useState<Stats>({ count: 0, capacity: 10000 });
  const [ready, setReady] = useState(false);
  const [celebrate, setCelebrate] = useState(false);

  useEffect(() => {
    const unsubSubs = subscribeToSubmissions((data) => {
      setSubmissions(data);
      setReady(true);
    });
    const unsubStats = subscribeToStats((data) => setStats(data));
    return () => {
      unsubSubs();
      unsubStats();
    };
  }, []);

  const handleComplete = useCallback(() => setCelebrate(true), []);

  return (
    <main className="min-h-screen bg-black text-white flex flex-col">
      {/* Celebration overlay */}
      <Celebration triggered={celebrate} />

      {/* Header */}
      <header className="flex items-center justify-between px-8 py-5 border-b border-white/10">
        <div>
          <h1 className="text-xl font-bold tracking-tight">Fan wall</h1>
          <p className="text-gray-500 text-xs mt-0.5">Live from the stadium</p>
        </div>
        <div className="text-right">
          <p className="text-2xl font-bold tabular-nums">
            {stats.count.toLocaleString()}
          </p>
          <p className="text-gray-500 text-xs">fans joined</p>
        </div>
        <button
          onClick={toggleFullscreen}
          className="text-gray-600 hover:text-white transition text-xs border
             border-white/10 px-3 py-1.5 rounded-lg hover:border-white/30"
        >
          Fullscreen
        </button>
      </header>

      {/* Meter */}
      <div className="px-8 py-4 border-b border-white/10">
        <MeterBar
          count={stats.count}
          capacity={stats.capacity}
          onComplete={handleComplete}
        />
      </div>

      {/* Grid */}
      <div className="flex-1 overflow-hidden px-4 py-4">
        {!ready ? (
          <div className="h-full flex items-center justify-center text-gray-600">
            Connecting...
          </div>
        ) : (
          <PhotoGrid submissions={submissions} />
        )}
      </div>
    </main>
  );
}
