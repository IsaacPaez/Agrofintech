// components/LivestockForm.tsx - Formulario para agregar/editar ganado
"use client";

import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { type LivestockCow, type LivestockFormProps } from '../types';
import { validateCowData, parseFormattedNumber, generateCowTag } from '../utils';
import { useLivestockData } from '../hooks/useLivestockData';
import {
  FormError,
  BasicInfoSection,
  AcquisitionSection,
  GenealogySection,
  NotesSection,
  FormButtons
} from './sections';

export default function LivestockForm({
  businessId,
  verticalId,
  cow,
  isOpen,
  onClose,
  onSuccess
}: LivestockFormProps) {
  const { cows, addCow, updateCow } = useLivestockData(businessId, verticalId);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);

  const [formData, setFormData] = useState({
    tag: '',
    name: '',
    breed: '',
    birth_date: '',
    status: 'active' as 'active' | 'inactive' | 'sold' | 'deceased' | 'pregnant',
    acquisition_type: 'purchase' as 'purchase' | 'birth' | 'donation' | 'transfer',
    acquisition_date: new Date().toISOString().split('T')[0],
    purchase_price: '',
    seller_name: '',
    notes: ''
  });

  const [selectedFather, setSelectedFather] = useState<LivestockCow | null>(null);
  const [selectedMother, setSelectedMother] = useState<LivestockCow | null>(null);

  // Inicializar formulario cuando se abre para edición
  useEffect(() => {
    if (isOpen) {
      if (cow) {
        // Modo edición - convertir valores null a string vacío
        setFormData({
          tag: cow.tag || '',
          name: cow.name || '',
          breed: cow.breed || '',
          birth_date: cow.birth_date || '',
          status: cow.status || 'active',
          acquisition_type: cow.acquisition_type || 'purchase',
          acquisition_date: cow.acquisition_date || cow.created_at?.split('T')[0] || '',
          purchase_price: cow.purchase_price?.toString() || cow.precio?.toString() || '',
          seller_name: cow.seller_name || '',
          notes: cow.notes || ''
        });
        // Inicializar padres seleccionados si existen
        setSelectedFather(cows.find(c => c.id === cow.father_id) || null);
        setSelectedMother(cows.find(c => c.id === cow.mother_id) || null);
      } else {
        // Modo creación - generar tag automático
        const existingTags = cows.map(c => c.tag);
        const newTag = generateCowTag(existingTags);
        setFormData({
          tag: newTag,
          name: '',
          breed: '',
          birth_date: '',
          status: 'active',
          acquisition_type: 'purchase',
          acquisition_date: new Date().toISOString().split('T')[0],
          purchase_price: '',
          seller_name: '',
          notes: ''
        });
        setSelectedFather(null);
        setSelectedMother(null);
      }
      setErrors([]);
    }
  }, [isOpen, cow, cows]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSelectChange = (name: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrors([]);

    try {
      // Crear objeto de datos del animal
      const cowData: Partial<LivestockCow> = {
        tag: formData.tag,
        name: formData.name,
        breed: formData.breed,
        birth_date: formData.birth_date,
        status: formData.status,
        acquisition_type: formData.acquisition_type,
        acquisition_date: formData.acquisition_date,
        notes: formData.notes,
        purchase_price: formData.purchase_price ? parseFormattedNumber(formData.purchase_price) : undefined,
        seller_name: formData.seller_name,
        father_id: selectedFather?.id,
        mother_id: selectedMother?.id,
        business_id: businessId,
        vertical_id: verticalId
      };

      // Validar datos
      const validationErrors = validateCowData(cowData);
      if (validationErrors.length > 0) {
        setErrors(validationErrors);
        return;
      }

      // Verificar tag único
      if (!cow || cow.tag !== formData.tag) {
        const existingCow = cows.find(c => c.tag === formData.tag && c.id !== cow?.id);
        if (existingCow) {
          setErrors(['La etiqueta ya está en uso por otro animal']);
          return;
        }
      }

      // Guardar datos
      const savedCow = cow ? await updateCow(cow.id, cowData) : await addCow(cowData);
      onSuccess(savedCow);
      onClose();

    } catch (error) {
      console.error('Error saving cow:', error);
      let errorMessage = 'Error al guardar el animal. Por favor, intenta de nuevo.';
      
      if (error instanceof Error) {
        errorMessage = `Error: ${error.message}`;
      }
      
      setErrors([errorMessage]);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex min-h-screen items-center justify-center p-4">
        <div className="fixed inset-0 bg-black/25" onClick={onClose} />
        
        <div className="relative bg-white rounded-xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b bg-gradient-to-r from-blue-600 to-blue-700">
            <h2 className="text-xl font-semibold text-white">
              {cow ? 'Editar Animal' : 'Agregar Nuevo Animal'}
            </h2>
            <button
              onClick={onClose}
              className="text-white hover:text-gray-200 transition-colors"
              disabled={loading}
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Content */}
          <div className="p-6 overflow-y-auto max-h-[calc(90vh-120px)]">
            <FormError errors={errors} />

            <form onSubmit={handleSubmit} className="space-y-8">
              <BasicInfoSection 
                formData={formData}
                onChange={handleChange}
                onSelectChange={handleSelectChange}
              />

              <AcquisitionSection 
                formData={formData}
                onChange={handleChange}
                onSelectChange={handleSelectChange}
              />

              <GenealogySection 
                cows={cows}
                selectedFather={selectedFather}
                selectedMother={selectedMother}
                onFatherSelect={setSelectedFather}
                onMotherSelect={setSelectedMother}
                showGenealogySection={formData.acquisition_type === 'birth'}
                currentCowId={cow?.id}
              />

              <NotesSection 
                formData={formData}
                onChange={handleChange}
              />

              <FormButtons 
                loading={loading}
                isEditing={!!cow}
                onCancel={onClose}
              />
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
