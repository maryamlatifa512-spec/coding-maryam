import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, Phone, Send, Loader2, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { z } from 'zod';
import { supabase } from '@/integrations/supabase/client';

const contactSchema = z.object({
  name: z.string().trim().min(1, 'Nama harus diisi'),
  email: z.string().trim().email('Email tidak valid'),
  subject: z.string().trim().min(1, 'Subjek harus diisi'),
  message: z.string().trim().min(1, 'Pesan harus diisi'),
});

const contactInfo = [
  {
    icon: Mail,
    label: 'Email',
    value: 'maryamlatifa512@gmail.com',
    href: 'mailto:maryamlatifa512@gmail.com',
  },
  {
    icon: Phone,
    label: 'WhatsApp',
    value: '+62 822-2565-2424',
    href: 'tel:+62 822-2565-2424',
  },
  {
    icon: MapPin,
    label: 'Lokasi',
    value: 'Banda Aceh 🌊',
    href: 'https://maps.app.goo.gl/E1GLC5JrUbEeaV2t9',
  },
];

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleChange = (e: any) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setErrors({});

    const result = contactSchema.safeParse(formData);
    if (!result.success) {
      const fieldErrors: any = {};
      result.error.errors.forEach((err) => {
        fieldErrors[err.path[0]] = err.message;
      });
      setErrors(fieldErrors);
      return;
    }

    setIsSubmitting(true);

    try {
      await supabase.functions.invoke('send-contact-email', {
        body: formData,
      });

      toast({
        title: 'Terkirim! 💌',
        description: 'Pesan kamu sudah sampai ke aku ✨',
      });

      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch {
      toast({
        title: 'Ups error 😭',
        description: 'Coba lagi nanti yaa',
        variant: 'destructive',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="
        py-20 md:py-28 relative overflow-hidden
        bg-gradient-to-b 
        from-pink-50/40 to-white
        dark:from-[#1a0f15] dark:to-[#0f0a0d]
      "
    >

      {/* 🌸 BACKGROUND GLOW */}
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div className="absolute w-[700px] h-[700px] bg-pink-300/20 blur-[180px] top-[-200px] left-[-200px]" />
        <div className="absolute w-[600px] h-[600px] bg-rose-400/20 blur-[160px] bottom-[-200px] right-[-200px]" />
      </div>

      <div className="container mx-auto px-4">

        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-center mb-14"
        >
          <span className="text-pink-500 mb-2 block">
            💌 Yuk ngobrol
          </span>

          <h2 className="text-3xl md:text-5xl font-bold text-gray-700 dark:text-gray-200 mb-3">
            Hubungi Aku ✨
          </h2>

          <p className="text-gray-500 dark:text-gray-400 max-w-xl mx-auto">
            Mau ngobrol, tanya sesuatu, atau cuma say hi juga gapapa kok 😆💕
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-10 max-w-6xl mx-auto">

          {/* LEFT */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <div>
              <h3 className="text-xl font-semibold mb-2 text-pink-500">
                Let’s connect 💖
              </h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm">
                Aku seneng banget kalau bisa kenalan atau ngobrol bareng ✨  
                Bisa soal coding, sekolah, atau random talk juga 😭
              </p>
            </div>

            {contactInfo.map((info, i) => (
              <motion.a
                key={info.label}
                href={info.href}
                target="_blank"
                className="group relative"
              >

                {/* glow */}
                <div className="absolute inset-0 rounded-xl blur-xl bg-pink-300/30 opacity-40 group-hover:opacity-80 transition" />

                <div className="
                  relative flex items-center gap-4 p-4 rounded-xl
                  bg-white/70 dark:bg-white/5
                  backdrop-blur-xl
                  border border-pink-200/40 dark:border-pink-400/20
                  transition hover:-translate-y-1
                ">
                  <info.icon className="text-pink-400" />
                  <div>
                    <p className="text-xs text-gray-400">{info.label}</p>
                    <p className="text-sm font-medium text-gray-700 dark:text-gray-200">
                      {info.value}
                    </p>
                  </div>
                </div>
              </motion.a>
            ))}
          </motion.div>

          {/* FORM */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
          >

            <form
              onSubmit={handleSubmit}
              className="
                relative p-6 rounded-2xl
                bg-white/70 dark:bg-white/5
                backdrop-blur-xl
                border border-pink-200/40 dark:border-pink-400/20
              "
            >

              {/* glow */}
              <div className="absolute inset-0 rounded-2xl blur-2xl bg-pink-300/20 opacity-60" />

              <div className="relative space-y-4">

                <Input
                  name="name"
                  placeholder="Nama kamu 🌸"
                  value={formData.name}
                  onChange={handleChange}
                />

                <Input
                  name="email"
                  placeholder="Email kamu 📧"
                  value={formData.email}
                  onChange={handleChange}
                />

                <Input
                  name="subject"
                  placeholder="Mau bahas apa? 💭"
                  value={formData.subject}
                  onChange={handleChange}
                />

                <Textarea
                  name="message"
                  placeholder="Tulis pesan kamu disini yaa ✨"
                  value={formData.message}
                  onChange={handleChange}
                />

                <Button
                  type="submit"
                  className="
                    w-full rounded-full
                    bg-pink-400 hover:bg-pink-500
                    text-white
                    shadow-[0_0_25px_rgba(244,114,182,0.4)]
                  "
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <Loader2 className="animate-spin mr-2" />
                  ) : (
                    <Send className="mr-2" />
                  )}
                  Kirim 💌
                </Button>

              </div>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}