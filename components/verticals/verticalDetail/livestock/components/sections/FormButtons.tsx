// components/sections/FormButtons.tsx - Botones del formulario
"use client";

import React from 'react';
import { Button } from '@/components/ui/button';
import { Save, Loader2 } from 'lucide-react';

interface FormButtonsProps {
  loading: boolean;
  isEditing: boolean;
  onCancel: () => void;
}

export default function FormButtons({ 
  loading, 
  isEditing, 
  onCancel 
}: FormButtonsProps) {
  return (
    <div className="flex justify-end gap-4 pt-6 border-t">
      <Button type="button" variant="outline" onClick={onCancel} disabled={loading}>
        Cancelar
      </Button>
      <Button type="submit" disabled={loading} className="min-w-[120px]">
        {loading ? (
          <div className="flex items-center gap-2">
            <Loader2 className="h-4 w-4 animate-spin" />
            Guardando...
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <Save className="h-4 w-4" />
            {isEditing ? 'Actualizar' : 'Guardar'}
          </div>
        )}
      </Button>
    </div>
  );
}
