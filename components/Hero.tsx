'use client';

import { motion } from 'motion/react';
import { MessageCircle } from 'lucide-react';

export default function Hero() {
  const whatsappUrl = "https://chat.whatsapp.com/LauhOgo6g5p6BdwGo959bw";

  return (
    <header 
      className="relative min-h-[85vh] flex items-center justify-center bg-cover bg-center overflow-hidden" 
      style={{
        backgroundImage: "linear-gradient(rgba(0, 0, 0, 0.65), rgba(0, 0, 0, 0.7)), url('https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1200')",
      }}
    >
      <div className="absolute inset-0 bg-black/10 pointer-events-none" />

      <div className="container mx-auto px-4 text-center z-10">
        {/* Floating WhatsApp Badge */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="inline-flex items-center gap-4 bg-white text-whatsapp-dark px-6 py-4 rounded-2xl shadow-2xl mb-8 border border-whatsapp-light/20 transform hover:scale-105 transition duration-300 cursor-pointer"
        >
          <div className="relative">
            <MessageCircle className="text-whatsapp-light h-10 w-10 animate-pulse fill-whatsapp-light" />
            <span className="absolute top-0 right-0 flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-whatsapp-light opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-whatsapp-light"></span>
            </span>
          </div>
          <div className="text-right">
            <p className="text-xs text-gray-500 font-bold">تواصل معنا الآن</p>
            <p className="text-lg font-extrabold text-whatsapp-dark">خدمة عملاء مميزة</p>
          </div>
        </motion.div>

        {/* Headline */}
        <motion.h1 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-4xl md:text-6xl font-black text-white leading-tight max-w-3xl mx-auto mb-6 tracking-tight drop-shadow-md"
        >
          نحن هنا لمساعدتك وتلبية احتياجاتك في أسرع وقت
        </motion.h1>

        {/* Subtitle */}
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-gray-200 text-lg md:text-2xl max-w-2xl mx-auto mb-10 font-light leading-relaxed"
        >
          فريقنا المحترف متواجد ومستعد للإجابة على جميع تساؤلاتكم وتوجيهكم مباشرة عبر الواتساب.
        </motion.p>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <a 
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-whatsapp-dark hover:bg-whatsapp text-white font-black text-xl px-10 py-5 rounded-full shadow-xl hover:shadow-whatsapp/50 transform hover:-translate-y-1 transition duration-300 group"
          >
            <span>اضغط هنا للانضمام إلى المجموعة</span>
            <MessageCircle className="h-6 w-6 group-hover:scale-110 transition-transform fill-white" />
          </a>
        </motion.div>
      </div>
    </header>
  );
}
