import React from "react";
import { motion } from "motion/react";
import { ShieldAlert, Terminal, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

export default function AdminTrap() {
  return (
    <div className="min-h-screen bg-[#0a0a0c] text-slate-100 flex flex-col items-center justify-center p-4 relative overflow-hidden font-mono selection:bg-rose-500 selection:text-white">
      {/* Dynamic scanline background effect */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,rgba(244,63,94,0.08)_0%,transparent_70%)]" />
      <div 
        className="absolute inset-0 pointer-events-none opacity-5"
        style={{
          backgroundImage: "linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.25) 50%), linear-gradient(90deg, rgba(255, 0, 0, 0.06), rgba(0, 255, 0, 0.02), rgba(0, 0, 255, 0.06))",
          backgroundSize: "100% 4px, 6px 100%"
        }}
      />

      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="max-w-md w-full bg-[#111115] border border-rose-500/20 rounded-2xl p-8 shadow-2xl relative z-10"
      >
        {/* Glowing badge */}
        <div className="flex justify-center mb-6">
          <div className="relative">
            <div className="absolute inset-0 bg-rose-500/20 blur-xl rounded-full" />
            <div className="bg-rose-950/40 border border-rose-500/30 p-4 rounded-full text-rose-500 relative">
              <ShieldAlert size={36} className="animate-pulse" />
            </div>
          </div>
        </div>

        {/* Title / Headers */}
        <h2 className="text-xl font-bold tracking-tight text-center text-rose-500 uppercase mb-2">
          Access Restricted
        </h2>
        
        {/* Terminal line decoration */}
        <div className="flex items-center gap-2 px-3 py-1.5 bg-[#18181f] border border-slate-800 rounded-lg text-slate-400 text-xs mb-6 font-mono">
          <Terminal size={14} className="text-rose-500" />
          <span>visitor@system:~$ ./check-privileges</span>
        </div>

        {/* Core required statements */}
        <div className="space-y-4 text-center my-6">
          <div className="text-lg font-black uppercase text-slate-100 tracking-wider">
            System Developed by Saqib
          </div>
          <p className="text-sm font-semibold tracking-wide text-rose-400 bg-rose-950/20 border border-rose-900/30 py-2.5 px-4 rounded-xl inline-block w-full">
            Hacking is not easy! 🛡️
          </p>
        </div>

        {/* Description */}
        <p className="text-xs text-slate-400 text-center leading-relaxed">
          The requested administrative endpoint is secured. Unauthorized access is restricted by our secure protocols.
        </p>

        {/* Actions */}
        <div className="mt-8 pt-6 border-t border-slate-800/60 flex flex-col gap-3">
          <Link
            to="/"
            className="w-full py-3 bg-rose-950/40 hover:bg-rose-900/40 border border-rose-500/30 text-rose-400 hover:text-rose-300 rounded-xl font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition-all active:scale-[0.98]"
          >
            <ArrowLeft size={14} /> Back to Safety
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
