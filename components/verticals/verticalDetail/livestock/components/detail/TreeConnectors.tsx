// components/detail/TreeConnectors.tsx - Conectores para el árbol genealógico
"use client";

import React from 'react';
import { Heart } from 'lucide-react';

export const TreeConnector = () => (
  <div className="flex items-center justify-center">
    <div className="w-px h-8 bg-gray-300"></div>
  </div>
);

export const HorizontalConnector = () => (
  <div className="flex items-center">
    <div className="h-px bg-gray-300 flex-1"></div>
    <Heart className="h-4 w-4 text-red-400 mx-2" />
    <div className="h-px bg-gray-300 flex-1"></div>
  </div>
);

export const UnknownParentNode = ({ gender }: { gender: 'male' | 'female' }) => (
  <div className="border-2 border-dashed border-gray-300 rounded-xl p-4 bg-gray-50 text-center">
    <div className="w-10 h-10 mx-auto mb-2 bg-gray-200 rounded-full flex items-center justify-center">
      <span className="text-gray-400">{gender === 'male' ? '♂️' : '♀️'}</span>
    </div>
    <div className="text-xs text-gray-400">
      {gender === 'male' ? 'Padre desconocido' : 'Madre desconocida'}
    </div>
  </div>
);
