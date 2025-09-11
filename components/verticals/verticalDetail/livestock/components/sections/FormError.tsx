// components/sections/FormError.tsx - Componente para mostrar errores de validación
"use client";

import React from 'react';

interface FormErrorProps {
  errors: string[];
}

export default function FormError({ errors }: FormErrorProps) {
  if (errors.length === 0) return null;

  return (
    <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
      <h4 className="text-sm font-medium text-red-800 mb-2">
        Por favor corrige los siguientes errores:
      </h4>
      <ul className="text-sm text-red-700 space-y-1">
        {errors.map((error, index) => (
          <li key={index}>• {error}</li>
        ))}
      </ul>
    </div>
  );
}
