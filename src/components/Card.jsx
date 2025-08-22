import React from 'react';
import { motion } from 'framer-motion';

/**
 * @param {{
 *   icon?: React.ElementType;
 *   title: string;
 *   description: string;
 *   className?: string;
 * }} props
 */
const Card = ({ icon: Icon, title, description, className = '' }) => {
  return (
    <motion.div
      className={`bg-secondary p-8 rounded-lg shadow-lg text-center ${className}`}
      whileHover={{ y: -5, scale: 1.02 }}
      transition={{ type: 'spring', stiffness: 300 }}
    >
      {Icon && (
        <div className="flex justify-center mb-4">
          <div className="p-4 bg-tertiary rounded-full">
            <Icon className="text-accent" size={32} />
          </div>
        </div>
      )}
      <h3 className="text-xl font-bold text-light mb-2">{title}</h3>
      <p className="text-light/70">{description}</p>
    </motion.div>
  );
};

export default Card;