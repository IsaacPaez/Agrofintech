// components/detail/AnimalNode.tsx - Nodo individual del árbol genealógico
"use client";

import React from 'react';
import { calculateAge } from '../../utils';

interface AnimalNodeProps {
  animal: {
    id: string;
    tag: string;
    name: string;
    breed: string;
    birth_date: string | null;
  };
  relationship: string;
  position?: 'left' | 'center' | 'right';
  size?: 'small' | 'normal' | 'large';
}

export default function AnimalNode({ 
  animal, 
  relationship,
  position = 'center',
  size = 'normal'
}: AnimalNodeProps) {
  const sizeClasses = {
    small: 'p-3',
    normal: 'p-4',
    large: 'p-6'
  };

  const iconSizes = {
    small: 'w-8 h-8',
    normal: 'w-10 h-10',
    large: 'w-14 h-14'
  };

  const positionColors = {
    left: 'border-blue-200 bg-blue-50', // Padre
    center: 'border-purple-200 bg-purple-50', // Animal actual
    right: 'border-pink-200 bg-pink-50' // Madre
  };

  return (
    <div className={`border-2 rounded-xl ${sizeClasses[size]} ${positionColors[position]} shadow-lg transition-all hover:shadow-xl hover:scale-105`}>
      <div className="text-center">
        <div className={`${iconSizes[size]} mx-auto mb-2 bg-white rounded-full flex items-center justify-center shadow-sm`}>
          <span className="text-2xl">
            {relationship === 'Padre' ? '♂️' : relationship === 'Madre' ? '♀️' : '🐄'}
          </span>
        </div>
        
        <div className="text-xs text-gray-600 uppercase tracking-wider font-semibold mb-1">
          {relationship}
        </div>
        
        <div className="font-bold text-gray-900 text-sm mb-1">
          {animal?.name || 'Sin nombre'}
        </div>
        
        <div className="text-xs text-gray-600 font-mono mb-1">
          #{animal?.tag || 'N/A'}
        </div>
        
        {animal?.breed && (
          <div className="text-xs text-gray-500 mb-1">
            {animal.breed}
          </div>
        )}
        
        {animal?.birth_date && (
          <div className="text-xs text-gray-500">
            {calculateAge(animal.birth_date)} años
          </div>
        )}
      </div>
    </div>
  );
}
