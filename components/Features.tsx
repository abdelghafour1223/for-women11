'use client';

import { motion } from 'motion/react';
import { MessageCircle, Zap, ShieldCheck } from 'lucide-react';

const features = [
  {
    icon: MessageCircle,
    iconBg: "bg-whatsapp-chat/60",
    iconColor: "text-whatsapp",
    title: "تواصل سهل",
    description: "(عبر الواتساب)",
  },
  {
    icon: Zap,
    iconBg: "bg-amber-50",
    iconColor: "text-amber-500",
    title: "دعم سريع",
    description: "(متواجدون دائماً)",
  },
  {
    icon: ShieldCheck,
    iconBg: "bg-emerald-50",
    iconColor: "text-emerald-600",
    title: "موثوق وآمن",
    description: "(خصوصيتك تهمنا)",
  }
];

export default function Features() {
  return (
    <section className="bg-white py-10 shadow-xl relative z-20 -mt-12 max-w-5xl mx-auto rounded-3xl px-8 border border-gray-100/80">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-center divide-y md:divide-y-0 md:divide-x md:divide-x-reverse divide-gray-100">
        {features.map((feat, idx) => {
          const Icon = feat.icon;
          return (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="pt-6 md:pt-0 flex flex-col items-center group first:pt-0"
            >
              <div className={`w-14 h-14 rounded-2xl ${feat.iconBg} flex items-center justify-center mb-4 shadow-inner transform group-hover:scale-110 transition duration-300`}>
                <Icon className={`${feat.iconColor} h-7 w-7`} />
              </div>
              <h3 className="font-extrabold text-xl text-gray-900 mb-2 group-hover:text-whatsapp-dark transition duration-300">
                {feat.title}
              </h3>
              <p className="text-sm font-medium text-gray-500 leading-relaxed">
                {feat.description}
              </p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
