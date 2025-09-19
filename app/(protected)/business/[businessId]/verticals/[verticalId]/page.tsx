"use client";

import React from 'react';
import { useParams } from 'next/navigation';
import { LivestockDashboard } from '@/components/verticals/verticalDetail/livestock';

export default function VerticalPage() {
  const params = useParams();
  const businessId = params.businessId as string;
  const verticalId = params.verticalId as string;

  return (
    <div className="container mx-auto px-4 py-6">
      <LivestockDashboard
        businessId={businessId}
        verticalId={verticalId}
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