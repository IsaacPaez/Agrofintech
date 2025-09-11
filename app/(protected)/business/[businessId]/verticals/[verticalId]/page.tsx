"use client";

import React from 'react';
import { useParams } from 'next/navigation';
import { LivestockDashboard } from '@/components/verticals/verticalDetail/livestock';

export default function VerticalPage() {
  const params = useParams();
  const businessId = params.businessId as string;
  const verticalId = params.verticalId as string;

  // TODO: Aquí se obtendría la información de la vertical para determinar el tipo
  // Por ahora asumimos que es una vertical de livestock
  
  return (
    <div className="container mx-auto px-4 py-6">
      <LivestockDashboard
        businessId={businessId}
        verticalId={verticalId}
        verticalName="Ganadería"
        customization={{
          title: "Gestión de Ganado",
          description: "Sistema integral para la gestión de tu rebaño",
          enabledFeatures: ['genealogy', 'expenses', 'analytics'],
          customColumns: ['tag', 'name', 'breed', 'age', 'status', 'price']
        }}
      />
    </div>
  );
}