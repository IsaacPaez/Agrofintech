// MetricsCard.tsx - Componente base para mostrar métricas
"use client";

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { MetricsCardProps } from './types';

export function MetricsCard({
  title,
  value,
  subtitle,
  trend,
  trendValue,
  icon,
  color = 'blue'
}: MetricsCardProps) {
  const colorClasses = {
    blue: {
      bg: 'bg-blue-50',
      text: 'text-blue-600',
      icon: 'text-blue-600'
    },
    green: {
      bg: 'bg-green-50',
      text: 'text-green-600',
      icon: 'text-green-600'
    },
    yellow: {
      bg: 'bg-yellow-50',
      text: 'text-yellow-600',
      icon: 'text-yellow-600'
    },
    red: {
      bg: 'bg-red-50',
      text: 'text-red-600',
      icon: 'text-red-600'
    },
    purple: {
      bg: 'bg-purple-50',
      text: 'text-purple-600',
      icon: 'text-purple-600'
    },
    orange: {
      bg: 'bg-orange-50',
      text: 'text-orange-600',
      icon: 'text-orange-600'
    }
  };

  const getTrendIcon = () => {
    switch (trend) {
      case 'up':
        return <TrendingUp className="h-4 w-4 text-green-500" />;
      case 'down':
        return <TrendingDown className="h-4 w-4 text-red-500" />;
      case 'stable':
        return <Minus className="h-4 w-4 text-gray-500" />;
      default:
        return null;
    }
  };

  const getTrendText = () => {
    if (!trend || !trendValue) return null;
    
    const sign = trend === 'up' ? '+' : trend === 'down' ? '-' : '';
    const textColor = trend === 'up' ? 'text-green-600' : 
                     trend === 'down' ? 'text-red-600' : 'text-gray-600';
    
    return (
      <div className={`flex items-center gap-1 text-sm font-medium ${textColor}`}>
        {getTrendIcon()}
        <span>{sign}{Math.abs(trendValue)}%</span>
      </div>
    );
  };

  return (
    <Card className="transition-all duration-200 hover:shadow-md">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-gray-600">
          {title}
        </CardTitle>
        {icon && (
          <div className={`p-2 rounded-lg ${colorClasses[color].bg}`}>
            <div className={colorClasses[color].icon}>
              {icon}
            </div>
          </div>
        )}
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-between">
          <div>
            <div className={`text-2xl font-bold ${colorClasses[color].text}`}>
              {value}
            </div>
            {subtitle && (
              <p className="text-xs text-gray-500 mt-1">
                {subtitle}
              </p>
            )}
          </div>
          {getTrendText()}
        </div>
      </CardContent>
    </Card>
  );
}
