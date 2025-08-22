import React from 'react';
import { motion } from 'framer-motion';
import PageWrapper from '../components/PageWrapper';
import Card from '../components/Card';
import { companyValues, teamMembers } from '../utils/constants';

const About = () => {
  const sectionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
  };

  return (
    <PageWrapper>
      <div className="bg-secondary pt-24 pb-12">
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-accent">Tentang Toko Ikan K.</h1>
          <p className="mt-4 text-lg text-light/80 max-w-3xl mx-auto">
            Lebih dari sekadar toko, kami adalah komunitas para pecinta dunia akuatik yang berdedikasi.
          </p>
        </div>
      </div>

      <motion.section
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="py-20"
      >
        <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold mb-4">Cerita Kami</h2>
            <p className="text-light/80 mb-4">
              Toko Ikan Kontol (TIK) didirikan pada tahun 2023 dari sebuah kecintaan mendalam terhadap keindahan dan ketenangan yang ditawarkan oleh ekosistem bawah air. Kami memulai dari garasi kecil dengan beberapa akuarium, dengan mimpi untuk membagikan hasrat ini kepada lebih banyak orang.
            </p>
            <p className="text-light/80">
              Kini, kami telah berkembang menjadi salah satu penyedia ikan hias dan konsumsi terpercaya, dengan fokus utama pada kualitas, kesehatan ikan, dan edukasi kepada pelanggan. Nama kami yang unik mencerminkan semangat kami yang berani dan berbeda, selalu berusaha memberikan yang terbaik dengan cara kami sendiri.
            </p>
          </div>
          <div className="w-full h-80 bg-tertiary rounded-lg overflow-hidden">
             <img src="https://images.unsplash.com/photo-1522078125257-84594d632c69?q=80&w=2070&auto=format&fit=crop" alt="Aquarium showcase" className="w-full h-full object-cover" loading="lazy" />
          </div>
        </div>
      </motion.section>

      <motion.section
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="py-20 bg-secondary"
      >
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-12">Nilai-Nilai Kami</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {companyValues.map((value, index) => (
              <Card key={index} icon={value.icon} title={value.title} description={value.description} />
            ))}
          </div>
        </div>
      </motion.section>

      <motion.section
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="py-20"
      >
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-12">Tim Profesional Kami</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <div key={index} className="text-center">
                <img src={member.image} alt={member.name} className="w-32 h-32 rounded-full mx-auto mb-4 object-cover border-4 border-accent" loading="lazy" />
                <h3 className="text-xl font-bold text-light">{member.name}</h3>
                <p className="text-accent">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </motion.section>
    </PageWrapper>
  );
};

export default About;