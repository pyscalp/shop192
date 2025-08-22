import React from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import PageWrapper from '../components/PageWrapper';
import Button from '../components/Button';
import { serviceDetails } from '../utils/constants';

const Services = () => {
  return (
    <PageWrapper>
      <div className="bg-secondary pt-24 pb-12">
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-accent">Layanan & Harga</h1>
          <p className="mt-4 text-lg text-light/80 max-w-3xl mx-auto">
            Paket komprehensif yang dirancang untuk memenuhi kebutuhan Anda, dari pemula hingga kolektor ahli.
          </p>
        </div>
      </div>

      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-3 gap-8 items-stretch">
            {serviceDetails.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`flex flex-col rounded-lg shadow-lg p-8 ${service.isFeatured ? 'bg-tertiary border-2 border-accent' : 'bg-secondary'}`}
              >
                {service.isFeatured && (
                  <span className="bg-accent text-primary font-bold text-sm px-3 py-1 rounded-full self-start mb-4">Paling Populer</span>
                )}
                <h2 className="text-2xl font-bold text-light mb-4">{service.title}</h2>
                <p className="text-4xl font-extrabold text-accent mb-6">{service.price}</p>
                <ul className="space-y-4 mb-8 flex-grow">
                  {service.features.map((feature, fIndex) => (
                    <li key={fIndex} className="flex items-center gap-3">
                      <Check className="text-accent" size={20} />
                      <span className="text-light/90">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button variant={service.isFeatured ? 'primary' : 'secondary'} className="w-full">
                  Pilih Paket
                </Button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-4">Butuh Layanan Kustom?</h2>
          <p className="text-light/70 max-w-2xl mx-auto mb-8">
            Kami juga melayani permintaan khusus, mulai dari pencarian ikan langka hingga pembuatan aquascape skala besar. Hubungi tim ahli kami untuk diskusi lebih lanjut.
          </p>
          <Button>Konsultasi Gratis</Button>
        </div>
      </section>
    </PageWrapper>
  );
};

export default Services;