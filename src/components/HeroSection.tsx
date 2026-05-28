import { motion } from 'framer-motion';
import { ArrowDown, Github, Youtube } from 'lucide-react';
import { Button } from '@/components/ui/button';
import ThreeScene from './ThreeScene';

export default function HeroSection() {
  const scrollToAbout = () => {
    const element = document.querySelector('#about');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <section
      id="home"
      className="
        relative min-h-screen flex items-center justify-center overflow-hidden
        bg-gradient-to-b from-pink-50/40 to-white
        dark:from-[#1a0f15] dark:to-[#0f0a0d]
      "
    >
      <ThreeScene />

      {/* glow halus biar ga flat */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(244,114,182,0.15),transparent_60%)] pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        
        <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-10">

          {/* FOTO */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex-shrink-0"
          >
            <div className="relative group">
              <img
                src="/fotolatifa1.jpg"
                alt="profile"
                className="w-56 h-72 md:w-64 md:h-80 object-cover rounded-2xl shadow-2xl transition duration-500 group-hover:scale-[1.03]"
              />

              {/* glow pink */}
              <div className="absolute inset-0 rounded-2xl blur-2xl bg-pink-300/40 opacity-70 group-hover:opacity-100 transition -z-10" />

              <div className="absolute inset-0 rounded-2xl border border-pink-200/40 dark:border-pink-300/20" />
            </div>
          </motion.div>

          {/* TEKS */}
          <div className="max-w-xl text-center md:text-left">

            {/* badge */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-block px-3 py-1 mb-3 text-xs rounded-full bg-pink-100/70 dark:bg-pink-400/10 backdrop-blur text-pink-600 dark:text-pink-300"
            >
              🎀 student • creator • dreamer
            </motion.div>

            {/* TITLE */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-4xl md:text-5xl font-bold mb-3"
            >
              <span className="text-pink-500 dark:text-pink-300">
                Halo 👋 aku
              </span>
              <br />
              <span className="bg-gradient-to-r from-pink-400 via-fuchsia-400 to-purple-400 bg-clip-text text-transparent">
                Latifa Maryam 💕
              </span>
            </motion.h1>

            {/* DESC */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="text-pink-600/80 dark:text-pink-200/80 mb-5 leading-relaxed"
            >
              Aku masih pelajar 📚 yang lagi suka banget explore dunia 
              <span className="font-medium text-pink-500 dark:text-pink-300"> web dev 💻</span>, 
              desain 🎨, dan konten 🎥.  
              <br /><br />
              Kadang overthinking 😭, kadang semangat banget 🔥, 
              tapi pelan-pelan aku lagi bangun skill dan versi terbaik diriku 🌸✨
            </motion.p>

            {/* BUTTON */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="flex flex-col sm:flex-row gap-3 justify-center md:justify-start mb-5"
            >
              <Button 
                size="lg" 
                className="rounded-full px-8 bg-pink-400 hover:bg-pink-500 text-white shadow-[0_0_25px_rgba(244,114,182,0.4)]"
                onClick={() => {
                  const element = document.querySelector('#projects');
                  if (element) element.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                🚀 Lihat Project
              </Button>

              <Button 
                variant="outline" 
                size="lg" 
                className="rounded-full px-8 border-pink-300 text-pink-500 hover:bg-pink-100 dark:border-pink-400 dark:text-pink-300"
                onClick={() => {
                  const element = document.querySelector('#contact');
                  if (element) element.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                💌 Chat Aku
              </Button>
            </motion.div>

            {/* SOCIAL */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9 }}
              className="flex gap-4 justify-center md:justify-start"
            >
              <a
                href="https://github.com/maryamlatifa512-spec/coding-maryam.git"
                target="_blank"
                className="p-2.5 rounded-full bg-pink-100/70 dark:bg-pink-400/10 backdrop-blur hover:scale-110 hover:shadow-[0_0_15px_rgba(244,114,182,0.4)] transition"
              >
                <Github className="w-5 h-5 text-pink-500 dark:text-pink-300" />
              </a>

              <a
                href="https://www.youtube.com/"
                target="_blank"
                className="p-2.5 rounded-full bg-pink-100/70 dark:bg-pink-400/10 backdrop-blur hover:scale-110 hover:shadow-[0_0_15px_rgba(244,114,182,0.4)] transition"
              >
                <Youtube className="w-5 h-5 text-pink-500 dark:text-pink-300" />
              </a>
            </motion.div>

          </div>
        </div>
      </div>

      {/* SCROLL */}
      <motion.button
        onClick={scrollToAbout}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 p-2.5 rounded-full bg-pink-100/70 dark:bg-pink-400/10 backdrop-blur hover:shadow-[0_0_20px_rgba(244,114,182,0.4)]"
        whileHover={{ scale: 1.1 }}
      >
        <ArrowDown className="h-5 w-5 text-pink-500 dark:text-pink-300" />
      </motion.button>
    </section>
  );
}