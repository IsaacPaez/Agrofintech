// components/sections/NotesSection.tsx - Sección de notas adicionales
"use client";

import React from 'react';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

interface NotesSectionProps {
  formData: {
    notes: string;
  };
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
}

export default function NotesSection({ 
  formData, 
  onChange 
}: NotesSectionProps) {
  return (
    <div className="bg-gradient-to-br from-gray-50 to-slate-50 rounded-xl p-6 border border-gray-200">
      <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
        <div className="w-6 h-6 bg-gray-500 rounded-md flex items-center justify-center">
          <span className="text-white text-xs">📝</span>
        </div>
        Notas Adicionales
      </h3>
      
      <div className="space-y-2">
        <Label htmlFor="notes" className="text-sm font-medium text-gray-700">
          Observaciones
        </Label>
        <Textarea
          id="notes"
          name="notes"
          value={formData.notes || ''}
          onChange={onChange}
          placeholder="Información adicional sobre el animal..."
          rows={4}
          className="border-gray-300 focus:border-gray-500 focus:ring-gray-500/20"
        />
      </div>
    </div>
  );
}
