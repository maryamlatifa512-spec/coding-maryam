import { motion } from 'framer-motion';
import { Sparkles, Calendar } from 'lucide-react';

const experiences = [
  {
    title: 'Juara Kelas 🎓',
    place: 'Sekolah',
    date: '2024',
    desc: 'Berusaha konsisten belajar walaupun kadang mager 😭✨',
    icon: '🏆',
    color: 'from-pink-300/30 to-rose-300/30',
  },
  {
    title: 'Belajar Web Dev 💻',
    place: 'Self Learning',
    date: '2024',
    desc: 'Mulai kenal coding dan bikin website pertama ✨',
    icon: '💡',
    color: 'from-fuchsia-300/30 to-pink-300/30',
  },
  {
    title: 'Content Creator 🎥',
    place: 'Hobi',
    date: '2023 - sekarang',
    desc: 'Suka bikin video walaupun kadang overthinking 😭',
    icon: '🎬',
    color: 'from-rose-300/30 to-orange-300/30',
  },
  {
    title: 'Hobi Renang 🏊‍♀️',
    place: 'Personal',
    date: 'Sejak kecil',
    desc: 'Tempat healing + recharge energi 💙',
    icon: '🌊',
    color: 'from-sky-300/30 to-blue-300/30',
  },
  {
    title: 'Belajar Konsisten 📅',
    place: 'Daily Life',
    date: 'On Progress',
    desc: 'Masih belajar biar ga males terus 😭✨',
    icon: '📖',
    color: 'from-purple-300/30 to-fuchsia-300/30',
  },
  {
    title: 'Cita-cita POLWAN 👮‍♀️',
    place: 'Future Dream',
    date: 'Soon ✨',
    desc: 'Pelan-pelan ngejar mimpi 💪🌸',
    icon: '⭐',
    color: 'from-yellow-300/30 to-orange-300/30',
  },
];

export default function CertificatesSection() {
  return (
    <section
      id="certificates"
      className="
        py-20 md:py-28
        bg-gradient-to-b 
        from-pink-50/40 to-white
        dark:from-[#1a0f15] dark:to-[#0f0a0d]
      "
    >
      <div className="container mx-auto px-4">

        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-pink-500 font-medium mb-2 block">
            🌸 Cerita Perjalananku
          </span>

          <h2 className="text-3xl md:text-5xl font-bold text-gray-700 dark:text-gray-200 mb-3">
            Prestasi & Pengalaman ✨
          </h2>

          <div className="w-16 h-1 bg-pink-400 mx-auto rounded-full" />
        </motion.div>

        {/* CARDS */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">

          {experiences.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative"
            >

              {/* 🔥 NEON GLOW BACKGROUND */}
              <div className="
                absolute inset-0 rounded-2xl blur-2xl opacity-40
                bg-gradient-to-br from-pink-400/40 to-rose-400/30
                group-hover:opacity-80
                transition duration-500
              " />

              {/* CARD */}
              <div className="
                relative h-full p-6 rounded-2xl
                bg-white/70 dark:bg-white/5
                backdrop-blur-xl
                border border-pink-200/40 dark:border-pink-400/20
                shadow-xl
                hover:-translate-y-2
                transition-all duration-500
              ">

                {/* ✨ inner glow */}
                <div className="
                  absolute inset-0 rounded-2xl
                  shadow-[inset_0_0_20px_rgba(244,114,182,0.15)]
                  group-hover:shadow-[inset_0_0_30px_rgba(244,114,182,0.25)]
                  transition duration-500
                " />

                {/* ICON */}
                <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-4 bg-gradient-to-br ${item.color}`}>
                  <span className="text-2xl">{item.icon}</span>
                </div>

                {/* CONTENT */}
                <div className="space-y-3 relative">

                  <div className="flex items-start gap-2">
                    <Sparkles className="h-4 w-4 text-pink-400 mt-1" />
                    <h3 className="font-semibold text-lg text-gray-700 dark:text-gray-200">
                      {item.title}
                    </h3>
                  </div>

                  <p className="text-sm text-pink-500">
                    {item.place}
                  </p>

                  <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
                    <Calendar className="h-3 w-3" />
                    {item.date}
                  </div>

                  <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                    {item.desc}
                  </p>

                </div>

              </div>
            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
}