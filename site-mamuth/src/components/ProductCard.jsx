import React from 'react';
import { motion } from 'framer-motion';
import CTAButton from '@/components/CTAButton';

const ProductCard = ({ image, name, description, specs, onCTAClick }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -5 }}
      className="bg-white rounded-xl shadow-lg overflow-hidden h-full flex flex-col"
    >
      <div className="h-48 overflow-hidden">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
          loading="lazy"
        />
      </div>
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl font-bold mb-3" style={{ color: 'var(--color-dark-blue)' }}>
          {name}
        </h3>
        <p className="text-gray-600 mb-4 flex-grow">{description}</p>
        {specs && (
          <ul className="mb-4 space-y-1">
            {specs.map((spec, index) => (
              <li key={index} className="text-sm text-gray-500 flex items-start">
                <span className="mr-2" style={{ color: 'var(--color-orange)' }}>•</span>
                {spec}
              </li>
            ))}
          </ul>
        )}
        <CTAButton onClick={onCTAClick} className="w-full">
          Solicitar Orçamento
        </CTAButton>
      </div>
    </motion.div>
  );
};

export default ProductCard;