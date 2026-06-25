'use client';

import { motion } from 'motion/react';
import { MessageCircle } from 'lucide-react';

export default function Footer() {
  const whatsappUrl = "https://chat.whatsapp.com/LauhOgo6g5p6BdwGo959bw";

  return (
    <footer className="bg-gray-950 text-gray-400 py-16 mt-20 border-t border-gray-900">
      <div className="container mx-auto px-4 max-w-xl text-center">
        
        <p className="mb-8 text-base text-gray-300 font-light leading-relaxed">
          إذا كان لديك أي استفسار آخر، لا تتردد في النقر أسفله والانضمام إلينا.
        </p>
        
        <motion.div
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <a 
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-3 bg-whatsapp hover:bg-whatsapp-light text-white font-extrabold text-lg py-5 px-8 rounded-2xl shadow-lg hover:shadow-whatsapp/30 transition duration-300"
          >
            <MessageCircle className="h-6 w-6 fill-white" />
            <span>انضم إلى مجموعتنا على واتساب</span>
          </a>
        </motion.div>
        
        <div className="mt-12 text-xs text-gray-600 border-t border-gray-900/50 pt-8 tracking-wide">
          &copy; 2026 جميع الحقوق محفوظة. محمية بموجب شروط الخصوصية.
        </div>
      </div>
    </footer>
  );
}
