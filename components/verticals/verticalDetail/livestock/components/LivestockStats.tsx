// components/LivestockStats.tsx - Componente de estadísticas generales
"use client";

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  Users, 
  TrendingUp, 
  Heart, 
  Baby, 
  DollarSign, 
  Calendar,
  Activity
} from 'lucide-react';
import { type LivestockStats } from '../types';
import { formatCurrency } from '../utils';

interface LivestockStatsProps {
  stats: LivestockStats | null;
  loading?: boolean;
}

export default function LivestockStats({ stats, loading }: LivestockStatsProps) {
  if (loading || !stats) {
    return (
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {[...Array(7)].map((_, i) => (
          <Card key={i}>
            <CardContent className="p-6">
              <div className="animate-pulse">
                <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                <div className="h-8 bg-gray-200 rounded w-1/2"></div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  const statCards = [
    {
      title: 'Total Ganado',
      value: stats.totalCows,
      icon: Users,
      color: 'blue',
      description: 'Total de animales registrados'
    },
    {
      title: 'Ganado Activo',
      value: stats.activeCows,
      icon: Activity,
      color: 'green',
      description: 'Animales en producción'
    },
    {
      title: 'Preñadas',
      value: stats.pregnantCows,
      icon: Heart,
      color: 'pink',
      description: 'Hembras gestantes'
    },
    {
      title: 'Ganado Joven',
      value: stats.youngStock,
      icon: Baby,
      color: 'yellow',
      description: 'Menores de 2 años'
    },
    {
      title: 'Edad Promedio',
      value: `${stats.avgAge.toFixed(1)} años`,
      icon: Calendar,
      color: 'purple',
      description: 'Edad promedio del rebaño'
    },
    {
      title: 'Valor Total',
      value: formatCurrency(stats.totalValue),
      icon: DollarSign,
      color: 'emerald',
      description: 'Valor total del inventario'
    },
    {
      title: 'Gastos Mensuales',
      value: formatCurrency(stats.monthlyExpenses),
      icon: TrendingUp,
      color: 'orange',
      description: 'Gastos promedio mensuales'
    }
  ];

  const getColorClasses = (color: string) => {
    const colors: Record<string, string> = {
      blue: 'text-blue-600 bg-blue-100',
      green: 'text-green-600 bg-green-100',
      pink: 'text-pink-600 bg-pink-100',
      yellow: 'text-yellow-600 bg-yellow-100',
      purple: 'text-purple-600 bg-purple-100',
      emerald: 'text-emerald-600 bg-emerald-100',
      orange: 'text-orange-600 bg-orange-100'
    };
    return colors[color] || 'text-gray-600 bg-gray-100';
  };

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {statCards.map((stat, index) => {
        const Icon = stat.icon;
        return (
          <Card key={index} className="hover:shadow-md transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">
                {stat.title}
              </CardTitle>
              <div className={`p-2 rounded-lg ${getColorClasses(stat.color)}`}>
                <Icon className="h-4 w-4" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 mb-1">
                {stat.value}
              </div>
              <p className="text-xs text-gray-500">
                {stat.description}
              </p>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
