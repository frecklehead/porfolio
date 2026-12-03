"use client"
import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Calendar, MapPin } from 'lucide-react';

const Volunteering = () => {
  const volunteeringData = [
    {
      title: "Chairperson",
      organization: "IEEE Women in Engineering, Pulchowk Affinity Group",
      duration: "2025 - Present",
      location: "Pulchowk Campus, Nepal",
      description: "Lead women-led outreach programmes on AI systems and cybersecurity, plus workshops and technical events for the chapter.",
      impact: "Women-led AI & security outreach"
    },
    {
      title: "Webmaster",
      organization: "IEEE Women in Engineering, Pulchowk Affinity Group",
      duration: "June 2024 - 2025",
      location: "Pulchowk Campus, Nepal",
      description: "Built and maintained the chapter website (https://edu.ieee.org/np-iep-wie/) and contributed to CYBERSHIKSHIT, a security-literacy programme for middle schoolers.",
      impact: "CYBERSHIKSHIT"
    },
    {
      title: "Open Source Contributor",
      organization: "Open Source Community",
      duration: "2022 - Present",
      location: "Remote",
      description: "Contributing to various open-source projects. Helping with bug fixes, feature development, and documentation improvements.",
      impact: "15+ repositories contributed"
    },

  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  return (
    <section id="volunteering" className="relative py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#eef9f2] via-[#e6f6ed] to-[#eef9f2] border-t border-[#d3ecdd]">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <div className="flex items-center gap-3 mb-4">
            <Heart className="h-8 w-8 text-[#3f8f6b]" />
            <h2 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-[#2f7d5b] to-[#3f8f6b] bg-clip-text text-transparent">
              Volunteering & Impact
            </h2>
          </div>
          <p className="text-[#4a6b5c] text-lg max-w-2xl">
            Dedicated to giving back to the community and helping others grow
          </p>
        </motion.div>

        {/* Timeline */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="space-y-6"
        >
          {volunteeringData.map((item, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ x: 5 }}
              className="group relative overflow-hidden rounded-xl border border-[#cfe9db] bg-white/80 backdrop-blur-sm p-6 sm:p-8 shadow-[0_8px_30px_rgba(47,125,91,0.06)] transition-all duration-300 hover:border-[#8cc9ab] hover:shadow-2xl hover:shadow-[#4f9d7a]/15"
            >
              {/* Background accent */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#b7e4c7]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              <div className="relative z-10">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4">
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold text-[#1f3d30] group-hover:text-[#2f7d5b] transition-colors mb-2">
                      {item.title}
                    </h3>
                    <p className="text-[#2f7d5b] font-semibold mb-3">
                      {item.organization}
                    </p>
                  </div>
                  {item.impact && (
                    <div className="px-4 py-2 bg-[#e3f5ea] border border-[#c6e8d5] rounded-lg whitespace-nowrap">
                      <p className="text-[#256a4c] font-semibold text-sm">
                        {item.impact}
                      </p>
                    </div>
                  )}
                </div>

                <p className="text-[#4a6b5c] mb-4 leading-relaxed">
                  {item.description}
                </p>

                <div className="flex flex-wrap gap-4 text-sm text-[#557565]">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-[#3f8f6b]" />
                    <span>{item.duration}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-[#3f8f6b]" />
                    <span>{item.location}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Volunteering;
