import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Download, X, Sparkles, Smartphone, Gift } from "lucide-react";

export default function PWAInstaller() {
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [showBanner, setShowBanner] = useState(false);
  const [isInstalled, setIsInstalled] = useState(false);

  useEffect(() => {
    // Check if app is already running in standalone mode (installed as PWA)
    if (window.matchMedia("(display-mode: standalone)").matches) {
      setIsInstalled(true);
    }

    const handleBeforeInstallPrompt = (e: Event) => {
      // Prevent original Chrome bar from popping up automatically
      e.preventDefault();
      // Stash the event so we can trigger it later
      setDeferredPrompt(e);
      // Show our gorgeous custom banner after 3 seconds of page load
      const timer = setTimeout(() => {
        setShowBanner(true);
      }, 3000);

      return () => clearTimeout(timer);
    };

    const handleAppInstalled = () => {
      console.log("Bday Surprise App successfully installed!");
      setIsInstalled(true);
      setShowBanner(false);
      setDeferredPrompt(null);
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
    window.addEventListener("appinstalled", handleAppInstalled);

    return () => {
      window.removeEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
      window.removeEventListener("appinstalled", handleAppInstalled);
    };
  }, []);

  const handleInstallClick = async () => {
    if (!deferredPrompt) return;
    
    // Show the browser's install prompt
    deferredPrompt.prompt();
    
    // Wait for the user's action
    const { outcome } = await deferredPrompt.userChoice;
    console.log(`User prompt outcome: ${outcome}`);
    
    if (outcome === "accepted") {
      setIsInstalled(true);
      setShowBanner(false);
    }
    // Clear deferred prompt so it can't be used again
    setDeferredPrompt(null);
  };

  const dismissBanner = () => {
    setShowBanner(false);
  };

  if (isInstalled || !deferredPrompt) return null;

  return (
    <AnimatePresence>
      {showBanner && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          className="fixed bottom-6 right-6 z-50 max-w-sm w-[calc(100vw-32px)] bg-white/95 backdrop-blur-md p-5 rounded-3xl shadow-[0_20px_50px_rgba(236,72,153,0.18)] border border-pink-100 flex flex-col gap-4 font-sans select-none"
          id="pwa-install-banner"
        >
          {/* Decorative Sparkle Glow */}
          <div className="absolute -top-3 -left-3 bg-gradient-to-tr from-pink-500 to-rose-500 text-white rounded-full p-1.5 shadow-md animate-pulse">
            <Sparkles size={14} />
          </div>

          <button
            onClick={dismissBanner}
            className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 hover:bg-slate-100 p-1 rounded-full transition-all"
            aria-label="Close installation prompt"
          >
            <X size={16} />
          </button>

          <div className="flex gap-4.5 items-start pr-4">
            <div className="bg-gradient-to-tr from-pink-100 to-rose-100 p-3 rounded-2xl text-pink-500 shrink-0 border border-pink-50 relative">
              <Gift size={24} className="animate-bounce" />
              <div className="absolute -bottom-1 -right-1 bg-indigo-500 text-white rounded-full p-0.5">
                <Smartphone size={10} />
              </div>
            </div>
            
            <div className="space-y-1">
              <h4 className="font-extrabold text-slate-800 text-[15px] tracking-tight leading-snug flex items-center gap-1">
                Install Bday Surprise! 🎂
              </h4>
              <p className="text-xs text-slate-500 font-medium leading-relaxed">
                Add to your phone or desktop home screen to quickly create and view interactive surprises offline!
              </p>
            </div>
          </div>

          <div className="flex gap-2 items-center w-full mt-1">
            <button
              onClick={handleInstallClick}
              className="flex-1 py-2.5 bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white font-extrabold rounded-2xl text-xs flex items-center justify-center gap-2 shadow-md shadow-pink-100 transition-all hover:scale-[1.02] active:scale-95"
            >
              <Download size={14} /> Install Web App
            </button>
            <button
              onClick={dismissBanner}
              className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-600 font-bold rounded-2xl text-xs transition-all active:scale-95"
            >
              Later
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
