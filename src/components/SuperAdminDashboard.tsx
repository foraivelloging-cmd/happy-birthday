import React from "react";
import { supabase } from "../lib/supabase";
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

export default function SuperAdminDashboard({
  configs,
  codes,
  loading,
  fetchData,
  newCode,
  setNewCode,
  generateRandomCode,
  handleAddCode,
  newAdminPassword,
  setNewAdminPassword,
  handleChangeAdminPassword,
  updatingPassword,
  deleteConfig,
  deleteCode,
}: any) {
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
                  {configs.map((app: any) => (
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
                    onChange={(e: any) => setNewCode(e.target.value)}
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

              {/* Update Master Password Form */}
              <form onSubmit={handleChangeAdminPassword} className="space-y-3">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
                  <Shield size={14} className="text-pink-500" /> Change Master Password
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="New Master Password..."
                    className="flex-1 bg-pink-50/50 border border-pink-100 rounded-xl px-3 py-2.5 outline-none focus:border-pink-500 focus:ring-1 focus:ring-pink-500 font-mono text-sm"
                    value={newAdminPassword}
                    onChange={(e: any) => setNewAdminPassword(e.target.value)}
                  />
                  <button
                    type="submit"
                    disabled={updatingPassword}
                    className="px-4 py-2.5 bg-pink-500 hover:bg-pink-600 text-white font-bold rounded-xl shadow-md transition-transform active:scale-95 disabled:bg-slate-300 pointer-events-auto"
                  >
                    {updatingPassword ? "..." : "Update"}
                  </button>
                </div>
              </form>

              <hr className="border-slate-100" />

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
                    {codes.map((c: any) => (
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
