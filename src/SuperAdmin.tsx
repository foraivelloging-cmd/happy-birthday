import React, { useState, useEffect } from "react";
import { supabase } from "./lib/supabase";
import {
  Loader2,
  Trash2,
  Key,
  Users,
  Plus,
  Shield,
  Sparkles,
} from "lucide-react";
import { Link } from "react-router-dom";

export default function SuperAdmin() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState("");

  const [configs, setConfigs] = useState<any[]>([]);
  const [codes, setCodes] = useState<any[]>([]);
  const [newCode, setNewCode] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // A simple hardcoded password for the super admin portal.
    // Replace with a stronger one or manage via server in production.
    if (password === "saqibadmin") {
      setIsAuthenticated(true);
      fetchData();
    } else {
      alert("Incorrect Password");
    }
  };

  const fetchData = async () => {
    setLoading(true);
    // Fetch apps
    const { data: c_configs } = await supabase
      .from("app_config")
      .select("id, receiverName, customMessage, created_at")
      .order("created_at", { ascending: false });
    // Fetch invite codes
    const { data: c_codes } = await supabase
      .from("invite_codes")
      .select("*")
      .order("created_at", { ascending: false });

    setConfigs(c_configs || []);
    setCodes(c_codes || []);
    setLoading(false);
  };

  const generateRandomCode = () => {
    setNewCode(Math.random().toString(36).substring(2, 10).toUpperCase());
  };

  const handleAddCode = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCode.trim()) return;

    try {
      const { error } = await supabase
        .from("invite_codes")
        .insert({ code: newCode.trim() });
      if (error) {
        if (error.code === "23505") {
          alert("This code already exists.");
        } else {
          alert("Error adding code: " + error.message);
        }
        return;
      }
      setNewCode("");
      fetchData();
    } catch (err: any) {
      alert("Failed: " + err.message);
    }
  };

  const deleteConfig = async (id: string) => {
    if (
      !window.confirm(
        `Are you sure you want to delete the website '${id}'? This will delete all their data.`,
      )
    )
      return;

    try {
      // Free up the code first if necessary, or just delete it.
      await supabase.from("invite_codes").delete().eq("used_by_slug", id);

      const { error } = await supabase.from("app_config").delete().eq("id", id);
      if (error) throw error;

      fetchData();
    } catch (err: any) {
      alert("Error deleting: " + err.message);
    }
  };

  const deleteCode = async (code: string) => {
    if (!window.confirm(`Delete the invite code '${code}'?`)) return;
    try {
      const { error } = await supabase
        .from("invite_codes")
        .delete()
        .eq("code", code);
      if (error) throw error;
      fetchData();
    } catch (err: any) {
      alert("Error deleting code: " + err.message);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-900 text-white font-sans p-6">
        <form
          onSubmit={handleLogin}
          className="w-full max-w-sm bg-slate-800 p-8 rounded-2xl shadow-2xl border border-slate-700/50 space-y-6"
        >
          <div className="text-center space-y-2">
            <div className="mx-auto w-12 h-12 bg-pink-500/20 text-pink-500 rounded-full flex items-center justify-center">
              <Shield size={24} />
            </div>
            <h1 className="text-2xl font-bold tracking-tight">
              Super Admin Hub
            </h1>
            <p className="text-slate-400 text-sm">
              Log in to manage websites & passwords.
            </p>
          </div>
          <div className="space-y-4">
            <input
              type="password"
              placeholder="Enter administrator password..."
              required
              className="w-full px-4 py-3 bg-slate-900 border border-slate-600 rounded-xl text-white outline-none focus:border-pink-500 focus:ring-1 focus:ring-pink-500 transition-all font-mono"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button
              type="submit"
              className="w-full py-3 bg-pink-500 hover:bg-pink-600 text-white font-bold rounded-xl shadow-lg transition-transform active:scale-95"
            >
              Access Dashboard
            </button>
          </div>
          <div className="text-center text-xs text-slate-500">
            Powered by Saqib
          </div>
        </form>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans p-4 sm:p-8">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <header className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-pink-100 text-pink-600 rounded-2xl">
              <Shield size={28} />
            </div>
            <div>
              <h1 className="text-2xl font-bold font-hand tracking-wide">
                Saqib Network Admin
              </h1>
              <p className="text-sm text-slate-500">
                Manage user apps and registration passwords.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={fetchData}
              className="px-4 py-2 text-sm font-bold bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg flex items-center gap-2"
            >
              <Loader2 size={16} className={loading ? "animate-spin" : ""} />{" "}
              Refresh Data
            </button>
            <Link
              to="/"
              className="px-4 py-2 text-sm font-bold bg-pink-500 hover:bg-pink-600 text-white rounded-lg"
            >
              Back to Site
            </Link>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Users/Websites */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold flex items-center gap-2">
                  <Users className="text-blue-500" /> Active Websites
                </h2>
                <div className="text-sm font-bold text-slate-500 px-3 py-1 bg-slate-100 rounded-full">
                  Total: {configs.length}
                </div>
              </div>

              {configs.length === 0 ? (
                <div className="text-center py-10 text-slate-400">
                  No websites created yet.
                </div>
              ) : (
                <div className="space-y-3">
                  {configs.map((app) => (
                    <div
                      key={app.id}
                      className="flex flex-col sm:flex-row sm:items-center justify-between bg-slate-50 border border-slate-100 p-4 rounded-2xl gap-4"
                    >
                      <div className="min-w-0">
                        <h3 className="font-bold text-slate-800 text-lg truncate flex items-center gap-2">
                          {app.receiverName}{" "}
                          <span className="text-xs font-mono font-normal text-slate-400 bg-white border border-slate-200 px-2 py-0.5 rounded">
                            /card/{app.id}
                          </span>
                        </h3>
                        <p className="text-sm text-slate-500 mt-1 line-clamp-1 italic">
                          "{app.customMessage || "No custom message"}"
                        </p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <Link
                          target="_blank"
                          to={`/card/${app.id}`}
                          className="px-3 py-1.5 bg-blue-100 text-blue-600 hover:bg-blue-200 text-sm font-bold rounded-lg"
                        >
                          View
                        </Link>
                        <button
                          onClick={() => deleteConfig(app.id)}
                          className="p-1.5 bg-red-100 hover:bg-red-200 text-red-600 rounded-lg transition-colors"
                          title="Delete this website"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right Column - Passwords/Codes */}
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 space-y-6">
              <h2 className="text-xl font-bold flex items-center gap-2">
                <Key className="text-amber-500" /> Registration Codes
              </h2>

              {/* Add New Code Form */}
              <form onSubmit={handleAddCode} className="space-y-3">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                  Create New Password
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="E.g. VIP-2026"
                    className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-3 outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 font-mono text-sm"
                    value={newCode}
                    onChange={(e) => setNewCode(e.target.value)}
                  />
                  <button
                    type="button"
                    onClick={generateRandomCode}
                    className="p-2.5 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-xl"
                    title="Generate Random"
                  >
                    <Sparkles size={16} />
                  </button>
                  <button
                    type="submit"
                    className="p-2.5 bg-amber-500 hover:bg-amber-600 text-white rounded-xl shadow-md transition-transform active:scale-95"
                  >
                    <Plus size={16} />
                  </button>
                </div>
              </form>

              <hr className="border-slate-100" />

              <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl space-y-3">
                <h3 className="text-sm font-bold text-pink-400">
                  Database Setup (Run in SQL Editor)
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  If you encounter "ERROR: 42601" or other issues, wipe old
                  policies and run this updated script exactly:
                </p>
                <textarea
                  readOnly
                  className="w-full h-40 bg-black/50 text-[10px] text-green-400 font-mono p-3 rounded-lg border border-slate-800 outline-none resize-none"
                  value={`-- 1. App Configuration Table
CREATE TABLE IF NOT EXISTS app_config (
  id TEXT PRIMARY KEY,
  "receiverName" TEXT,
  "creatorName" TEXT,
  "targetDate" TEXT,
  "customMessage" TEXT,
  "photoUrl" TEXT,
  "musicUrl" TEXT,
  "galleryImages" JSONB,
  "coupleImages" JSONB,
  "galleryCaptions" JSONB,
  "coupleCaptions" JSONB,
  "themePreset" TEXT,
  "fallingEffect" TEXT,
  "challengeQuestion" TEXT,
  "challengeAnswer" TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);

ALTER TABLE app_config ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Enable read for all" ON app_config;
DROP POLICY IF EXISTS "Enable insert for all" ON app_config;
DROP POLICY IF EXISTS "Enable update for all" ON app_config;
DROP POLICY IF EXISTS "Enable delete for all" ON app_config;
DROP POLICY IF EXISTS "Enable upsert for all" ON app_config;

-- Separate robust policies
CREATE POLICY "Enable read for all" ON app_config FOR SELECT USING (true);
CREATE POLICY "Enable insert for all" ON app_config FOR INSERT WITH CHECK (true);
CREATE POLICY "Enable update for all" ON app_config FOR UPDATE USING (true) WITH CHECK (true);
CREATE POLICY "Enable delete for all" ON app_config FOR DELETE USING (true);

-- 2. Invite Codes Table
CREATE TABLE IF NOT EXISTS invite_codes (
  code TEXT PRIMARY KEY,
  is_used BOOLEAN DEFAULT false,
  used_by_slug TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);

ALTER TABLE invite_codes ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Enable read for all" ON invite_codes;
DROP POLICY IF EXISTS "Enable insert for all" ON invite_codes;
DROP POLICY IF EXISTS "Enable update for all" ON invite_codes;
DROP POLICY IF EXISTS "Enable delete for all" ON invite_codes;

CREATE POLICY "Enable read for all" ON invite_codes FOR SELECT USING (true);
CREATE POLICY "Enable insert for all" ON invite_codes FOR INSERT WITH CHECK (true);
CREATE POLICY "Enable update for all" ON invite_codes FOR UPDATE USING (true) WITH CHECK (true);
CREATE POLICY "Enable delete for all" ON invite_codes FOR DELETE USING (true);`}
                />
              </div>

              <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl space-y-3 mt-4">
                <h3 className="text-sm font-bold text-amber-400">
                  Update Missing Columns (Run in SQL Editor)
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  If data is failing to save online, run this script to add
                  missing properties:
                </p>
                <textarea
                  readOnly
                  className="w-full h-24 bg-black/50 text-[10px] text-green-400 font-mono p-3 rounded-lg border border-slate-800 outline-none resize-none"
                  value={`ALTER TABLE app_config ADD COLUMN IF NOT EXISTS "galleryImages" JSONB;
ALTER TABLE app_config ADD COLUMN IF NOT EXISTS "coupleImages" JSONB;
ALTER TABLE app_config ADD COLUMN IF NOT EXISTS "galleryCaptions" JSONB;
ALTER TABLE app_config ADD COLUMN IF NOT EXISTS "coupleCaptions" JSONB;
ALTER TABLE app_config ADD COLUMN IF NOT EXISTS "themePreset" TEXT;
ALTER TABLE app_config ADD COLUMN IF NOT EXISTS "fallingEffect" TEXT;
ALTER TABLE app_config ADD COLUMN IF NOT EXISTS "challengeQuestion" TEXT;
ALTER TABLE app_config ADD COLUMN IF NOT EXISTS "challengeAnswer" TEXT;
ALTER TABLE app_config ADD COLUMN IF NOT EXISTS "replies" JSONB;
ALTER TABLE app_config ADD COLUMN IF NOT EXISTS "owner_id" UUID;`}
                />
              </div>

              {/* List of Codes */}
              <div className="space-y-3">
                <h3 className="text-sm font-bold text-slate-700">
                  Existing Passwords
                </h3>
                {codes.length === 0 ? (
                  <div className="text-xs text-slate-400">
                    No passwords generated.
                  </div>
                ) : (
                  <div className="space-y-2 max-h-[50vh] overflow-y-auto pr-2">
                    {codes.map((c) => (
                      <div
                        key={c.code}
                        className="flex items-center justify-between bg-slate-50 border border-slate-100 p-3 rounded-xl border-l-4"
                        style={{
                          borderLeftColor: c.is_used ? "#94a3b8" : "#10b981",
                        }}
                      >
                        <div className="flex flex-col">
                          <span className="font-mono text-sm font-bold text-slate-700">
                            {c.code}
                          </span>
                          {c.is_used ? (
                            <span className="text-[10px] uppercase font-bold text-slate-400 mt-1">
                              Used for: {c.used_by_slug}
                            </span>
                          ) : (
                            <span className="text-[10px] uppercase font-bold text-emerald-500 mt-1">
                              Available ✨
                            </span>
                          )}
                        </div>
                        <button
                          onClick={() => deleteCode(c.code)}
                          className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
