// components/detail/ExpensesTab.tsx - Pestaña de gastos
"use client";

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { DollarSign, Calendar } from 'lucide-react';
import { formatCurrency, formatDate } from '../../utils';

interface ExpenseItem {
  id: string;
  amount: number;
  description: string;
  date: string;
  expense_type: string;
  supplier_name?: string;
  category?: string;
  created_at?: string;
}

interface ExpensesTabProps {
  expenses: ExpenseItem[];
  loading: boolean;
}

export default function ExpensesTab({
  expenses,
  loading
}: ExpensesTabProps) {
  const totalExpenses = expenses.reduce((sum, expense) => sum + (expense.amount || 0), 0);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-gray-500">Cargando gastos...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Resumen de gastos */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-600">Total de Gastos</p>
                <p className="text-2xl font-bold text-gray-900">
                  {formatCurrency(totalExpenses)}
                </p>
              </div>
              <DollarSign className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-600">Número de Registros</p>
                <p className="text-2xl font-bold text-gray-900">{expenses.length}</p>
              </div>
              <Calendar className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-600">Promedio por Gasto</p>
                <p className="text-2xl font-bold text-gray-900">
                  {expenses.length > 0 ? formatCurrency(totalExpenses / expenses.length) : formatCurrency(0)}
                </p>
              </div>
              <DollarSign className="h-8 w-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Lista de gastos */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-gray-800">
            <DollarSign className="h-5 w-5 text-green-600" />
            Historial de Gastos
          </CardTitle>
        </CardHeader>
        <CardContent>
          {expenses.length > 0 ? (
            <div className="space-y-3">
              {expenses.map((expense, index) => (
                <div 
                  key={expense.id || index} 
                  className="flex items-center justify-between p-4 border rounded-lg bg-gray-50"
                >
                  <div className="flex-1">
                    <div className="font-medium text-gray-900">
                      {expense.description || 'Gasto sin descripción'}
                    </div>
                    <div className="text-sm text-gray-600">
                      {expense.category || 'Sin categoría'} • {formatDate(expense.date || expense.created_at || null)}
                    </div>
                  </div>
                  <div className="font-semibold text-gray-900">
                    {formatCurrency(expense.amount || 0)}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-gray-500">
              <DollarSign className="h-12 w-12 mx-auto mb-4 text-gray-300" />
              <p>No hay gastos registrados para este animal</p>
              <p className="text-sm mt-2">Los gastos aparecerán aquí cuando sean agregados</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
