import { motion } from 'framer-motion';
import { Github, Youtube, Heart, Sparkles } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: Github, href: 'https://github.com/maryamlatifa512-spec/coding-maryam.git', label: 'GitHub' },
    { icon: Youtube, href: 'https://www.youtube.com/', label: 'YouTube' },
  ];

  return (
    <footer
      className="
        relative py-10 overflow-hidden
        bg-gradient-to-b 
        from-pink-50/40 to-white
        dark:from-[#1a0f15] dark:to-[#0f0a0d]
        border-t border-pink-200/40 dark:border-pink-400/20
      "
    >

      {/* 🌸 BACKGROUND GLOW */}
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div className="absolute w-[500px] h-[500px] bg-pink-300/30 blur-[150px] left-[-150px] bottom-[-150px]" />
        <div className="absolute w-[400px] h-[400px] bg-rose-400/30 blur-[120px] right-[-150px] top-[-150px]" />
      </div>

      <div className="container mx-auto px-4">

        <div className="flex flex-col md:flex-row items-center justify-between gap-6">

          {/* LEFT TEXT */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center md:text-left space-y-1"
          >
            <p className="text-sm text-gray-600 dark:text-gray-300 flex items-center justify-center md:justify-start gap-2">
              © {currentYear} dibuat dengan
              <Heart className="h-4 w-4 text-pink-500 fill-pink-500 animate-pulse" />
              oleh <span className="font-medium text-pink-500">Latifa 🌸</span>
            </p>

            <p className="text-xs text-gray-400">
              pelajar • belajar coding • lagi berkembang ✨
            </p>
          </motion.div>

          {/* SOCIAL */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="flex items-center gap-4"
          >
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                className="group relative"
              >

                {/* glow */}
                <div className="absolute inset-0 rounded-full blur-lg bg-pink-300/40 opacity-0 group-hover:opacity-80 transition" />

                <div className="
                  relative p-3 rounded-full
                  bg-white/70 dark:bg-white/5
                  backdrop-blur-xl
                  border border-pink-200/40 dark:border-pink-400/20
                  text-pink-500
                  group-hover:scale-110
                  group-hover:shadow-[0_0_15px_rgba(244,114,182,0.5)]
                  transition
                ">
                  <social.icon className="h-5 w-5" />
                </div>
              </a>
            ))}
          </motion.div>

        </div>

        {/* BOTTOM LINE */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-center mt-6 text-xs text-gray-400 flex items-center justify-center gap-1"
        >
          dibuat dengan <Sparkles className="w-3 h-3 text-pink-400" /> dan sedikit overthinking 😭✨
        </motion.div>

      </div>
    </footer>
  );
}