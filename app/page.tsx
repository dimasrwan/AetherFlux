"use client";
import React, { useState, useEffect } from "react";

export default function AetherFlux() {
  const [data, setData] = useState({ price: 50000, status: "STABLE" });

  // Logika Simulasi Data Bergerak
  useEffect(() => {
    const interval = setInterval(() => {
      const newPrice = 50000 + (Math.random() * 400 - 200);
      setData({
        price: newPrice,
        status: Math.random() > 0.8 ? "VOLATILE" : "STABLE",
      });
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <main className="min-h-screen bg-[#020617] text-[#f1f5f9] p-4 md:p-10 font-mono relative overflow-hidden">
      {/* --- CYBER ARCTIC VISUAL EFFECTS --- */}
      {/* Primary Glow */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-cyan-500/10 blur-[120px] rounded-full -z-10 animate-pulse" />
      {/* Secondary Glow */}
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-indigo-500/10 blur-[120px] rounded-full -z-10" />
      {/* Scanline Effect */}
      <div className="fixed inset-0 pointer-events-none bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.1)_50%),linear-gradient(90deg,rgba(255,0,0,0.02),rgba(0,255,0,0.01),rgba(0,0,255,0.02))] bg-[length:100%_4px,3px_100%] -z-5" />

      {/* --- HEADER SECTION --- */}
      <header className="flex justify-between items-end border-b border-cyan-500/20 pb-6 mb-10">
        <div>
          <h1 className="text-4xl font-black tracking-tighter text-cyan-400 drop-shadow-[0_0_10px_rgba(34,211,238,0.5)]">
            AETHER<span className="text-cyan-900">_</span>FLUX
          </h1>
          <p className="text-[10px] text-cyan-500/60 tracking-[0.4em] uppercase mt-1">
            Quantum Terminal // Arctic_Protocol_v2
          </p>
        </div>
        <div className="text-right">
          <p className="text-[10px] text-slate-500 uppercase tracking-widest">
            System Status
          </p>
          <div className="flex items-center gap-2 justify-end">
            <div
              className={`h-1.5 w-1.5 rounded-full ${data.status === "STABLE" ? "bg-cyan-400 shadow-[0_0_8px_#22d3ee]" : "bg-yellow-400 shadow-[0_0_8px_#fbbf24] animate-ping"}`}
            />
            <p
              className={`text-xs font-bold ${data.status === "STABLE" ? "text-cyan-100" : "text-yellow-400"}`}
            >
              {data.status}
            </p>
          </div>
        </div>
      </header>

      {/* --- MAIN DASHBOARD GRID --- */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Card 1: Main Feed (Glassmorphism Arctic) */}
        <div className="lg:col-span-3 p-8 rounded-2xl border border-cyan-500/20 bg-white/[0.03] backdrop-blur-xl shadow-[0_0_30px_rgba(0,0,0,0.3)] relative group">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyan-500/40 to-transparent" />

          <div className="flex justify-between items-start mb-12">
            <div>
              <h2 className="text-xs text-cyan-400/80 uppercase tracking-[0.2em] font-bold">
                Live_Asset_Stream
              </h2>
              <p className="text-[9px] text-slate-500 mt-1">
                SATELLITE_UPLINK: ACTIVE
              </p>
            </div>
            <span className="text-[10px] bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 px-3 py-1 rounded-full font-bold">
              BTC / USD
            </span>
          </div>

          <div className="flex items-baseline gap-4">
            <span className="text-7xl md:text-8xl font-black tracking-tighter text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.1)]">
              <span className="text-cyan-500 text-5xl mr-2">$</span>
              {data.price.toLocaleString(undefined, {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}
            </span>
          </div>

          {/* Placeholder for Chart (Cyber Arctic Styled) */}
          <div className="mt-16 h-48 w-full border-b border-cyan-500/10 flex items-end gap-1.5 group-hover:border-cyan-500/30 transition-colors">
            {[...Array(30)].map((_, i) => (
              <div
                key={i}
                className="bg-gradient-to-t from-cyan-600/40 to-cyan-400/10 w-full hover:from-cyan-400 transition-all cursor-crosshair rounded-t-sm"
                style={{ height: `${20 + Math.random() * 80}%` }}
              />
            ))}
          </div>
        </div>

        {/* Card 2: Sidebar Stats */}
        <div className="flex flex-col gap-6">
          <div className="p-6 rounded-2xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.04] transition-colors">
            <h3 className="text-[10px] text-cyan-500/50 uppercase mb-4 tracking-widest font-bold">
              Core_Latency
            </h3>
            <div className="flex items-end gap-2">
              <p className="text-3xl font-bold text-white tracking-tighter">
                14
              </p>
              <span className="text-xs text-cyan-600 mb-1 font-bold italic">
                MS
              </span>
            </div>
          </div>

          <div className="p-6 rounded-2xl border border-cyan-500/20 bg-cyan-950/20 relative overflow-hidden group">
            <div className="absolute inset-0 bg-cyan-500/[0.03] group-hover:bg-cyan-500/[0.06] transition-colors" />
            <h3 className="text-[10px] text-cyan-400 uppercase mb-4 tracking-widest font-bold">
              Network_Alerts
            </h3>
            <div className="space-y-3 text-[10px] text-cyan-100/60 relative z-10">
              <p className="flex items-start gap-2 border-l-2 border-cyan-400 pl-3 leading-tight tracking-tight">
                <span className="text-cyan-400 font-bold tracking-normal text-[8px] mt-0.5">
                  ●
                </span>
                INCOMING_FLUX_DETECTED
              </p>
              <p className="flex items-start gap-2 border-l-2 border-white/10 pl-3 leading-tight tracking-tight">
                <span className="text-white/20 font-bold tracking-normal text-[8px] mt-0.5">
                  ●
                </span>
                SYNCING_BLOCKCHAIN_NODE_01
              </p>
            </div>
          </div>

          <div className="mt-auto p-4 rounded-xl border border-dashed border-cyan-500/10 text-center">
            <p className="text-[9px] text-cyan-500/30 font-bold animate-pulse">
              ENCRYPTION: AES_256_ACTIVE
            </p>
          </div>
        </div>
      </div>

      {/* --- FOOTER --- */}
      <footer className="mt-20 opacity-30 text-[10px] flex justify-between uppercase tracking-[0.4em] font-bold border-t border-cyan-500/10 pt-6 text-cyan-100">
        <span>© 2026 AetherCorp Digital</span>
        <span className="hidden md:block">Protocol: 0x_FLUX_SECURE</span>
        <span>Secure Connection Established</span>
      </footer>
    </main>
  );
}
