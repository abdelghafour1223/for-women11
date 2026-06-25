'use client';

import { motion } from 'motion/react';
import { MessageCircle } from 'lucide-react';

export default function StickyCTA() {
  const whatsappUrl = "https://chat.whatsapp.com/LauhOgo6g5p6BdwGo959bw";

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 p-4 md:p-6 bg-white/80 backdrop-blur-lg border-t border-gray-100 shadow-[0_-10px_25px_rgba(0,0,0,0.05)] flex justify-center items-center">
      <div className="w-full max-w-xl">
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: "spring", stiffness: 300, damping: 25 }}
        >
          <a 
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-3 bg-whatsapp-light hover:bg-whatsapp text-white font-black text-lg md:text-xl py-4 px-6 rounded-2xl shadow-lg shadow-whatsapp-light/20 hover:shadow-whatsapp/40 transform hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300"
            id="sticky-whatsapp-btn"
          >
            <div className="relative">
              <MessageCircle className="h-6 w-6 fill-white animate-bounce" />
              <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-white"></span>
              </span>
            </div>
            <span>اضغط هنا للانضمام إلى المجموعة</span>
          </a>
        </motion.div>
      </div>
    </div>
  );
}
