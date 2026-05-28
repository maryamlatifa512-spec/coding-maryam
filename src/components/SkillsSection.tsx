import { motion } from 'framer-motion';

const subjects = {
  wajib: [
    { name: 'Matematika 📐', level: 85 },
    { name: 'Bahasa Indonesia 📖', level: 90 },
    { name: 'Bahasa Inggris 🌍', level: 80 },
    { name: 'IPA 🔬', level: 78 },
    { name: 'IPS 🌏', level: 75 },
  ],
  favorit: [
    { name: 'Seni Budaya 🎨', level: 92 },
    { name: 'Informatika 💻', level: 88 },
    { name: 'Olahraga 🏃‍♀️', level: 86 },
    { name: 'Prakarya ✂️', level: 82 },
    { name: 'PKN 🇮🇩', level: 84 },
  ],
  vibe: [
    { name: 'Mood Belajar 😴➡️🔥', level: 70 },
    { name: 'Konsistensi 📅', level: 75 },
    { name: 'Overthinking 😭', level: 95 },
    { name: 'Semangat 💪✨', level: 88 },
    { name: 'Fokus 🎧', level: 78 },
  ],
};

function SkillBar({ name, level, delay }: { name: string; level: number; delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className="space-y-2"
    >
      <div className="flex justify-between items-center">
        <span className="text-pink-600 dark:text-pink-200 font-medium">{name}</span>
        <span className="text-xs text-pink-400">{level}%</span>
      </div>

      <div className="h-2 bg-pink-100/60 dark:bg-pink-400/10 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: delay + 0.2, ease: 'easeOut' }}
          className="h-full rounded-full bg-gradient-to-r from-pink-400 via-fuchsia-400 to-purple-400 shadow-[0_0_10px_rgba(244,114,182,0.4)]"
        />
      </div>
    </motion.div>
  );
}

export default function SkillsSection() {
  return (
    <section
      id="skills"
      className="
        py-20 md:py-28
        bg-gradient-to-b from-pink-50/40 to-white
        dark:from-[#1a0f15] dark:to-[#0f0a0d]
      "
    >
      <div className="container mx-auto px-4">

        {/* TITLE */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-pink-500 font-medium mb-2 block">
            📚 My Favourite Subjects
          </span>
          <h2 className="text-3xl md:text-5xl font-bold mb-3 text-gray-700 dark:text-gray-200">
            Subjects & My Vibe✨
          </h2>
          <div className="w-16 h-1 bg-pink-400 mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">

          {/* WAJIB */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-6 rounded-2xl bg-white/70 dark:bg-white/5 backdrop-blur border border-pink-200/40 dark:border-pink-400/20 shadow-xl hover:scale-[1.02] transition"
          >
            <h3 className="text-lg font-semibold mb-4 text-pink-500">
              📘 Mapel Wajib
            </h3>

            <div className="space-y-4">
              {subjects.wajib.map((item, i) => (
                <SkillBar key={item.name} {...item} delay={i * 0.1} />
              ))}
            </div>
          </motion.div>

          {/* FAVORIT */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="p-6 rounded-2xl bg-white/70 dark:bg-white/5 backdrop-blur border border-pink-200/40 dark:border-pink-400/20 shadow-xl hover:scale-[1.02] transition"
          >
            <h3 className="text-lg font-semibold mb-4 text-pink-500">
              💖 Favoritku
            </h3>

            <div className="space-y-4">
              {subjects.favorit.map((item, i) => (
                <SkillBar key={item.name} {...item} delay={i * 0.1} />
              ))}
            </div>
          </motion.div>

          {/* VIBE */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="p-6 rounded-2xl bg-white/70 dark:bg-white/5 backdrop-blur border border-pink-200/40 dark:border-pink-400/20 shadow-xl hover:scale-[1.02] transition"
          >
            <h3 className="text-lg font-semibold mb-4 text-pink-500">
              🌸 Study Vibes
            </h3>

            <div className="space-y-4">
              {subjects.vibe.map((item, i) => (
                <SkillBar key={item.name} {...item} delay={i * 0.1} />
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}