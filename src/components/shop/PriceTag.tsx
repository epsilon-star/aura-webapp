import React from 'react';
import { formatPriceFA } from '../../utils/faUtils';

interface PriceTagProps {
  price: number;
  className?: string;
  size?: 'sm' | 'base' | 'lg' | 'xl';
}

export const PriceTag: React.FC<PriceTagProps> = ({ price, className = '', size = 'base' }) => {
  const formattedPrice = formatPriceFA(price);

  const sizeClasses = {
    sm: 'text-xs sm:text-sm font-bold',
    base: 'text-sm sm:text-base font-bold',
    lg: 'text-base sm:text-lg font-black',
    xl: 'text-xl sm:text-2xl font-black font-sans',
  };

  return (
    <span id={`price-tag-${price}`} className={`text-terracotta-600 font-sans ${sizeClasses[size]} ${className}`}>
      {formattedPrice}
    </span>
  );
};
