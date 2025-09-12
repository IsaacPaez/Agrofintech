// components/detail/GeneralInfoTab.tsx - Pestaña de información general
"use client";

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  DollarSign, 
  FileText
} from 'lucide-react';
import { type LivestockCow } from '../../types';
import { 
  calculateAge, 
  formatCurrency, 
  formatDate, 
  getStatusBadgeVariant,
  getStatusLabel,
  getAcquisitionTypeLabel
} from '../../utils';

interface GeneralInfoTabProps {
  cow: LivestockCow;
}

export default function GeneralInfoTab({ cow }: GeneralInfoTabProps) {
  const InfoCard = ({ 
    title, 
    icon, 
    children 
  }: { 
    title: string; 
    icon: React.ReactNode; 
    children: React.ReactNode; 
  }) => (
    <Card>
      <CardHeader className="pb-2 sm:pb-3">
        <CardTitle className="text-base sm:text-lg flex items-center gap-2 text-gray-800">
          {icon}
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-2 sm:space-y-3">
        {children}
      </CardContent>
    </Card>
  );

  const InfoRow = ({ 
    label, 
    value, 
    highlight = false 
  }: { 
    label: string; 
    value: React.ReactNode; 
    highlight?: boolean; 
  }) => (
    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center py-2 border-b border-gray-100 last:border-0 space-y-1 sm:space-y-0">
      <span className="text-xs sm:text-sm text-gray-600 font-medium">{label}:</span>
      <span className={`text-xs sm:text-sm ${highlight ? 'font-semibold text-gray-900' : 'text-gray-800'}`}>
        {value}
      </span>
    </div>
  );

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
      <InfoCard
        title="Información Básica"
        icon={<FileText className="h-5 w-5 text-blue-600" />}
      >
        <InfoRow label="Etiqueta" value={cow.tag} highlight />
        <InfoRow label="Nombre" value={cow.name || 'Sin nombre'} highlight />
        <InfoRow label="Raza" value={cow.breed} />
        <InfoRow label="Edad" value={`${calculateAge(cow.birth_date)} años`} />
        <InfoRow 
          label="Estado" 
          value={
            <Badge variant={getStatusBadgeVariant(cow.status)}>
              {getStatusLabel(cow.status)}
            </Badge>
          } 
        />
        <InfoRow label="Fecha de Nacimiento" value={formatDate(cow.birth_date)} />
      </InfoCard>

      <InfoCard
        title="Información de Adquisición"
        icon={<DollarSign className="h-5 w-5 text-green-600" />}
      >
        <InfoRow 
          label="Tipo de Adquisición" 
          value={getAcquisitionTypeLabel(cow.acquisition_type || 'purchase')} 
        />
        <InfoRow 
          label="Fecha de Adquisición" 
          value={formatDate(cow.acquisition_date || cow.created_at || null)} 
        />
        {(cow.purchase_price || cow.precio) && (
          <InfoRow 
            label="Precio de Compra" 
            value={formatCurrency(cow.purchase_price || cow.precio!)} 
            highlight 
          />
        )}
        {cow.seller_name && (
          <InfoRow label="Vendedor" value={cow.seller_name} />
        )}
      </InfoCard>

      {cow.notes && (
        <div className="md:col-span-2">
          <InfoCard
            title="Notas y Observaciones"
            icon={<FileText className="h-5 w-5 text-purple-600" />}
          >
            <div className="bg-gray-50 rounded-lg p-3 md:p-4">
              <p className="text-sm text-gray-700 whitespace-pre-wrap">
                {cow.notes}
              </p>
            </div>
          </InfoCard>
        </div>
      )}
    </div>
  );
}
