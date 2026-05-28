import { useState, useEffect } from "react";
import { DotLottiePlayer } from "@dotlottie/react-player";
import { motion, AnimatePresence } from "framer-motion";

import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

// 🌸 LOADING SCREEN UPGRADE
const LoadingScreen = () => {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
      className="
        fixed inset-0 z-50 flex flex-col items-center justify-center
        bg-gradient-to-b from-[#1a0f15] to-[#0f0a0d]
        overflow-hidden
      "
    >

      {/* ✨ background glow */}
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div className="absolute w-[600px] h-[600px] bg-pink-400/30 blur-[180px] top-[-200px] left-[-200px]" />
        <div className="absolute w-[500px] h-[500px] bg-rose-400/30 blur-[160px] bottom-[-200px] right-[-200px]" />
      </div>

      {/* 🎀 animation */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="w-56 h-56"
      >
        <DotLottiePlayer
          src="https://lottie.host/de9ccb04-7b93-43c1-8487-745a0cafc5ed/7kj1CGy9jM.lottie"
          autoplay
          loop
        />
      </motion.div>

      {/* 💬 text */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="text-center mt-4"
      >
        <p className="text-pink-300 text-sm">
          tunggu bentar yaa ✨
        </p>

        <p className="text-xs text-pink-200/70 mt-1">
          lagi nyiapin sesuatu yang cantik buat kamu 💖
        </p>
      </motion.div>

      {/* 🌸 loading dots */}
      <motion.div
        className="flex gap-2 mt-4"
      >
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            animate={{ y: [0, -6, 0] }}
            transition={{
              duration: 0.8,
              repeat: Infinity,
              delay: i * 0.2,
            }}
            className="w-2 h-2 bg-pink-300 rounded-full"
          />
        ))}
      </motion.div>

    </motion.div>
  );
};

// --- APP ---
const App = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />

        <AnimatePresence mode="wait">
          {isLoading ? (
            <LoadingScreen key="loading" />
          ) : (
            <BrowserRouter key="app">
              <Routes>
                <Route path="/" element={<Index />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </BrowserRouter>
          )}
        </AnimatePresence>

      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;