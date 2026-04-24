"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { submitToWebhook } from "@/lib/webhook";

export function ExitPopup() {
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Show once per session
    if (sessionStorage.getItem("bcs-exit-shown")) return;

    const handleMouseLeave = (e: MouseEvent) => {
      // Trigger when mouse leaves the top of the window
      if (e.clientY <= 0 && !dismissed) {
        setVisible(true);
        sessionStorage.setItem("bcs-exit-shown", "1");
      }
    };

    // Delay attaching listener so it doesn't fire immediately
    const timer = setTimeout(() => {
      document.addEventListener("mouseleave", handleMouseLeave);
    }, 10000); // 10s delay

    return () => {
      clearTimeout(timer);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [dismissed]);

  const handleDismiss = () => {
    setDismissed(true);
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <div className="fixed inset-0 z-[10000] flex items-center justify-center p-6">
          {/* Backdrop */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleDismiss}
            className="absolute inset-0 bg-plum-deep/80 backdrop-blur-md cursor-pointer"
          />
          
          {/* Modal Container */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative bg-white w-full max-w-[500px] rounded-3xl overflow-hidden shadow-2xl"
          >
            <div className="bg-gold h-1.5 w-full" />
            <button 
              onClick={handleDismiss}
              className="absolute top-4 right-4 text-gray-bcs-300 hover:text-plum-deep transition-colors text-xl"
              aria-label="Close"
            >
              ✕
            </button>

            <div className="p-10 text-center">
              {!submitted ? (
                <>
                  <div className="text-5xl mb-6">📖</div>
                  <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-orchid mb-4">
                    Wait — Take This Before You Go
                  </h3>
                  <h2 className="font-serif text-2xl text-plum-deep mb-4 leading-tight">
                    Download our 100 Proven Consulting Models
                  </h2>
                  <p className="text-gray-bcs-500 text-sm leading-relaxed mb-10">
                    The comprehensive guide to consulting frameworks used by top firms worldwide. 8 categories, 100 models, fee ranges included. Free.
                  </p>
                  
                  <form 
                    onSubmit={async (e) => {
                      e.preventDefault();
                      setLoading(true);
                      const success = await submitToWebhook({
                        email,
                        source: "BCS",
                        tag: "BCS Resource",
                        type: "resource",
                        formName: "100 Proven Consulting Models (Exit Popup)",
                      });
                      if (success) {
                        setSubmitted(true);
                      }
                      setLoading(false);
                    }} 
                    className="space-y-4"
                  >
                    <input 
                      type="email" 
                      placeholder="Your email address" 
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-cream border border-black/10 rounded-xl px-6 py-4 outline-none focus:border-gold transition-colors text-plum-deep text-center"
                      required
                      disabled={loading}
                    />
                    <button 
                      type="submit"
                      disabled={loading}
                      className="btn btn-gold w-full justify-center py-5 uppercase font-black tracking-widest disabled:opacity-50"
                    >
                      {loading ? "Sending..." : "Download Free"}
                    </button>
                    <button 
                      type="button"
                      onClick={handleDismiss}
                      className="text-[10px] font-bold text-gray-bcs-300 uppercase tracking-widest mt-4 hover:text-plum-deep transition-colors"
                    >
                      No thanks, I have all the frameworks I need
                    </button>
                  </form>
                </>
              ) : (
                <div className="py-10">
                  <div className="text-5xl mb-6">✅</div>
                  <h3 className="font-serif text-2xl text-plum-deep mb-4">Your download is on its way</h3>
                  <p className="text-gray-bcs-500 text-sm leading-relaxed mb-8">
                    Check your inbox. While you wait, see how our graduates have built profitable consulting practices.
                  </p>
                  <Link href="/success-stories" onClick={handleDismiss} className="btn btn-dark px-10 py-4 uppercase font-black tracking-widest text-xs">
                    See Success Stories
                  </Link>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
