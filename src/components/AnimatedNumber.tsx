import React, { useEffect, useState } from 'react';
import { motion, useSpring, useTransform } from 'motion/react';

import { formatCurrency } from '../utils/format';

interface AnimatedNumberProps {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  useAbbreviation?: boolean;
}

export const AnimatedNumber: React.FC<AnimatedNumberProps> = ({ 
  value, 
  prefix = '', 
  suffix = '', 
  decimals = 0,
  useAbbreviation = false
}) => {
  const spring = useSpring(value, {
    mass: 1,
    stiffness: 50,
    damping: 15,
  });

  const displayValue = useTransform(spring, (latest) => {
    if (useAbbreviation) {
      return formatCurrency(latest).replace('$', prefix) + suffix;
    }
    
    return `${prefix}${latest.toLocaleString(undefined, {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    })}${suffix}`;
  });

  useEffect(() => {
    spring.set(value);
  }, [value, spring]);

  return <motion.span>{displayValue}</motion.span>;
};
