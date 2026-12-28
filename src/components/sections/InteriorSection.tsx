import React from 'react';
import { motion } from 'motion/react';
import WaitingRoomImage from '../../대기실.jpg';
import TreatmentRoomImage from '../../치료실 전경.jpg';

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

export default function InteriorSection() {
  return (
    <section className="pt-12 md:pt-20 pb-8 md:pb-10 bg-[#fefaf4]">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-6 md:mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">한의원 둘러보기</h2>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8 md:gap-12">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn}>
            <div className="rounded-xl overflow-hidden mb-2 relative aspect-[4/3] bg-white">
              <img src={WaitingRoomImage} alt="대기실" loading="lazy" className="w-full h-full object-cover" onError={(e) => { e.currentTarget.style.display='none'; }} />
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-center text-primary">대기실</h3>
          </motion.div>
          
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn}>
            <div className="rounded-xl overflow-hidden mb-2 relative aspect-[4/3] bg-white">
              <img src={TreatmentRoomImage} alt="치료실 전경" loading="lazy" className="w-full h-full object-cover" onError={(e) => { e.currentTarget.style.display='none'; }} />
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-center text-primary">치료실 전경</h3>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
