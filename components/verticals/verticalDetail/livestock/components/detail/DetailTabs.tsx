// components/detail/DetailTabs.tsx - Pestañas de navegación del detalle
"use client";

import React from 'react';

interface DetailTabsProps {
  activeTab: 'general' | 'genealogy' | 'expenses' | 'specialization';
  onTabChange: (tab: 'general' | 'genealogy' | 'expenses' | 'specialization') => void;
  hasSpecialization?: boolean;
  specializationLabel?: string;
}

export default function DetailTabs({
  activeTab,
  onTabChange,
  hasSpecialization = false,
  specializationLabel = 'Especialización'
}: DetailTabsProps) {
  const baseTabs = [
    { id: 'general', label: 'Información General', icon: 'ℹ️' },
    { id: 'genealogy', label: 'Genealogía', icon: '🧬' },
    { id: 'expenses', label: 'Gastos', icon: '💰' }
  ] as const;

  const specializationTab = {
    id: 'specialization',
    label: specializationLabel,
    icon: '📊'
  } as const;

  const tabs = hasSpecialization 
    ? [specializationTab, ...baseTabs]
    : baseTabs;

  return (
    <div className="border-b">
      <nav className="flex overflow-x-auto px-4 sm:px-6">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id as any)}
            className={`flex-shrink-0 py-3 sm:py-4 px-2 sm:px-1 border-b-2 font-medium text-xs sm:text-sm transition-colors ${
              activeTab === tab.id
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            <span className="flex items-center gap-1 sm:gap-2">
              <span>{tab.icon}</span>
              <span className="hidden sm:inline">{tab.label}</span>
              <span className="sm:hidden">
                {tab.id === 'general' ? 'Info' : 
                 tab.id === 'genealogy' ? 'Gen.' : 
                 tab.id === 'expenses' ? 'Gastos' :
                 tab.id === 'specialization' ? 'Esp.' : 'Tab'}
              </span>
            </span>
          </button>
        ))}
      </nav>
    </div>
  );
}
