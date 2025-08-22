import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

/**
 * @param {{
 *   imageSrc: string | null;
 *   onClose: () => void;
 * }} props
 */
const Lightbox = ({ imageSrc, onClose }) => {
  return (
    <AnimatePresence>
      {imageSrc && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ scale: 0.5 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0.5 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl max-h-full"
          >
            <img src={imageSrc} alt="Enlarged view" className="max-w-full max-h-[90vh] object-contain rounded-lg" />
            <button
              onClick={onClose}
              className="absolute -top-4 -right-4 bg-accent text-primary rounded-full p-2 hover:bg-yellow-300 transition-colors"
              aria-label="Close lightbox"
            >
              <X size={24} />
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Lightbox;