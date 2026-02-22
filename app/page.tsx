"use client";
import React, { useState, useEffect } from "react";

export default function AetherFlux() {
  const [price, setPrice] = useState(0);

  // Simulasi pengambilan data (Nanti kita ganti dengan API asli)
  useEffect(() => {
    const interval = setInterval(() => {
      setPrice(Math.random() * (50000 - 48000) + 48000);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-[#050505] text-slate-200 p-6 md:p-12 font-mono">
      {/* Background Glow */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-cyan-900/20 blur-[120px] rounded-full"></div>
      </div>

      {/* Header */}
      <header className="flex justify-between items-center border-b border-white/10 pb-6 mb-12">
        <div>
          <h1 className="text-2xl font-black tracking-[0.2em] text-cyan-400">
            AETHER_FLUX
          </h1>
          <p className="text-[10px] text-slate-500 mt-1 uppercase tracking-widest">
            Quantum Data Terminal v1.0
          </p>
        </div>
        <div className="flex items-center gap-4">
          <div className="h-2 w-2 bg-green-500 rounded-full animate-pulse"></div>
          <span className="text-xs text-slate-400">NETWORK_ONLINE</span>
        </div>
      </header>

      {/* Grid Dashboard */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Main Card */}
        <div className="md:col-span-2 p-8 rounded-xl border border-white/5 bg-white/[0.02] backdrop-blur-xl">
          <h3 className="text-xs text-cyan-500 mb-4 uppercase tracking-tighter">
            Market_Data / BTC_USD
          </h3>
          <div className="flex items-baseline gap-4">
            <span className="text-6xl font-bold tracking-tighter">
              ${price.toLocaleString(undefined, { maximumFractionDigits: 2 })}
            </span>
            <span className="text-green-400 text-sm font-bold">+2.4%</span>
          </div>
          <div className="mt-8 h-[200px] w-full bg-gradient-to-t from-cyan-500/10 to-transparent border-b border-cyan-500/50">
            {/* Area untuk Chart nanti */}
            <p className="text-center pt-20 text-slate-600 text-xs tracking-widest">
              LIVE_FLUX_STREAMING...
            </p>
          </div>
        </div>

        {/* Side Panel */}
        <div className="flex flex-col gap-6">
          <div className="p-6 rounded-xl border border-white/5 bg-white/[0.02]">
            <h3 className="text-xs text-slate-500 mb-2 uppercase">
              System_Load
            </h3>
            <div className="w-full bg-slate-800 h-1 rounded-full overflow-hidden">
              <div className="bg-cyan-500 h-full w-[65%]"></div>
            </div>
            <p className="text-right text-[10px] mt-2 text-cyan-500">
              65% OPTIMIZED
            </p>
          </div>

          <div className="p-6 rounded-xl border border-cyan-500/20 bg-cyan-500/5">
            <h3 className="text-xs text-cyan-500 mb-2 uppercase">Alert_Log</h3>
            <p className="text-[10px] text-slate-400 leading-relaxed">
              [14:20] Signal spike detected in sector 7G... <br />
              [14:21] Latency stabilized at 12ms...
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
