import { useState } from 'react';
import { motion } from 'framer-motion';

export default function AboutSection() {
  const [open, setOpen] = useState<number | null>(0);

  const accordionData = [
    {
      title: '👩‍💻 Tentang Aku',
      content:
        'Hai! aku Latifa Maryam, pelajar MAN 1 Banda Aceh yang lagi penasaran banget sama dunia coding 💻. Awalnya cuma coba-coba, tapi makin ke sini malah jadi suka dan pengen belajar lebih dalam lagi 🚀',
    },
    {
      title: '🌱 Perjalanan',
      content:
        'Aku masih di tahap belajar, kadang ngerti 🤓 kadang juga bingung 😵‍💫. Tapi dari situ aku pelan-pelan mulai paham dan nikmatin prosesnya ✨',
    },
    {
      title: '🎯 Kehidupan & Cita-cita',
      content:
        'Aku lahir di Banda Aceh, 14 Oktober 2010 🎂. Aku suka banget berenang 🏊‍♀️ dan itu jadi salah satu hobiku. Cita-citaku pengen jadi POLWAN 🚓 yang kuat dan membanggakan 💪',
    },
  ];

  return (
    <section id="about" className="py-20 md:py-28 bg-gradient-to-b from-pink-50/40 to-white dark:from-[#1a0f15] dark:to-[#0f0a0d]">
      <div className="container mx-auto px-4">

        {/* TITLE */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-pink-500 font-medium mb-2 block">
            💖 About Me
          </span>
          <h2 className="text-3xl md:text-5xl font-bold mb-3 text-gray-700 dark:text-gray-200">
            Know Me Better👀
          </h2>
          <div className="w-16 h-1 bg-pink-400 mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-10 items-center max-w-6xl mx-auto">

          {/* FOTO PORTRAIT LEBIH PADAT */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="relative flex justify-center">

              <div className="relative group">

                {/* GLOW */}
                <div className="absolute -inset-4 bg-gradient-to-tr from-pink-300 via-fuchsia-300 to-purple-300 opacity-30 blur-2xl rounded-[2rem] group-hover:opacity-50 transition duration-500" />

                {/* FRAME */}
                <div className="relative rounded-[2rem] overflow-hidden border border-pink-200/40 dark:border-pink-400/20 bg-white/60 dark:bg-white/5 backdrop-blur-xl shadow-2xl">

                  <img
                    src="/fotolatifa2.jpg"
                    alt="profile"
                    className="w-64 h-80 md:w-72 md:h-[24rem] object-cover transition duration-500 group-hover:scale-105"
                  />

                  {/* overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none" />
                </div>

                {/* ring */}
                <div className="absolute inset-0 rounded-[2rem] border border-pink-300/30 pointer-events-none" />

              </div>

            </div>
          </motion.div>

          {/* ACCORDION + BIO */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-5"
          >

            {/* ACCORDION */}
            {accordionData.map((item, index) => (
              <div
                key={index}
                className="rounded-xl border border-pink-200/40 dark:border-pink-400/20 bg-white/70 dark:bg-white/5 backdrop-blur"
              >
                <button
                  onClick={() => setOpen(open === index ? null : index)}
                  className="w-full text-left px-4 py-3 flex justify-between items-center"
                >
                  <span className="font-medium text-pink-600 dark:text-pink-300">
                    {item.title}
                  </span>
                  <span className="text-pink-400">
                    {open === index ? '−' : '+'}
                  </span>
                </button>

                <motion.div
                  initial={false}
                  animate={{
                    height: open === index ? 'auto' : 0,
                    opacity: open === index ? 1 : 0,
                  }}
                  transition={{ duration: 0.4 }}
                  className="overflow-hidden px-4"
                >
                  <p className="pb-4 text-pink-700/80 dark:text-pink-200/80 leading-relaxed">
                    {item.content}
                  </p>
                </motion.div>
              </div>
            ))}

            {/* BIO */}
            <div className="mt-6 p-5 rounded-xl bg-pink-100/60 dark:bg-pink-400/10 backdrop-blur border border-pink-200/40 dark:border-pink-400/20 shadow-sm">
              <h4 className="font-semibold text-pink-600 dark:text-pink-300 mb-2">
                📌 Biografi Singkat
              </h4>
              <p className="text-pink-700/80 dark:text-pink-200/80 text-sm leading-relaxed">
                Nama: Latifa Maryam <br />
                Lahir: Banda Aceh, 14 Oktober 2010 🎂 <br />
                Hobi: Berenang 🏊‍♀️ <br />
                Cita-cita: Menjadi POLWAN 🚓 <br />
                Status: Pelajar ✨
              </p>
            </div>

          </motion.div>
        </div>
      </div>
    </section>
  );
}