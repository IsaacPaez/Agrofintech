// components/detail/DetailTabs.tsx - Pestañas de navegación del detalle
"use client";

import React from 'react';

interface DetailTabsProps {
  activeTab: 'general' | 'genealogy' | 'expenses';
  onTabChange: (tab: 'general' | 'genealogy' | 'expenses') => void;
}

export default function DetailTabs({
  activeTab,
  onTabChange
}: DetailTabsProps) {
  const tabs = [
    { id: 'general', label: 'Información General', icon: 'ℹ️' },
    { id: 'genealogy', label: 'Genealogía', icon: '🧬' },
    { id: 'expenses', label: 'Gastos', icon: '💰' }
  ] as const;

  return (
    <div className="border-b">
      <nav className="flex space-x-8 px-6">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
              activeTab === tab.id
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            <span className="flex items-center gap-2">
              <span>{tab.icon}</span>
              {tab.label}
            </span>
          </button>
        ))}
      </nav>
    </div>
  );
}
