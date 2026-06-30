import React, { useState, useEffect } from 'react';
import { X, Calendar, DollarSign, Tag, Sliders, CheckSquare, Sparkles, MessageSquare } from 'lucide-react';
import { AppState, Transaction } from '../types';

interface QuickEntryModalProps {
  isOpen: boolean;
  onClose: () => void;
  state: AppState;
  defaultCategory?: string;
  defaultArea?: string;
  onAddTransaction: (transaction: Omit<Transaction, 'id'>) => void;
}

export default function QuickEntryModal({ 
  isOpen, 
  onClose, 
  state, 
  defaultCategory, 
  defaultArea,
  onAddTransaction 
}: QuickEntryModalProps) {
  
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [amount, setAmount] = useState('');
  const [type, setType] = useState<'receita' | 'despesa'>('despesa');
  const [area, setArea] = useState<Transaction['area']>('familia');
  const [category, setCategory] = useState('Supermercado');
  const [paymentMethod, setPaymentMethod] = useState('Cartão de Crédito');
  const [observation, setObservation] = useState('');

  // Synchronize default values if passed when opening modal
  useEffect(() => {
    if (defaultCategory) {
      setCategory(defaultCategory);
    }
    if (defaultArea) {
      if (defaultArea === 'Cartão de Crédito') {
        setArea('cartao');
        setPaymentMethod('Cartão de Crédito');
      } else if (defaultArea === 'D&V Comunicação') {
        setArea('empresa');
      }
    }
  }, [defaultCategory, defaultArea, isOpen]);

  if (!isOpen) return null;

  // Dynamically populated category option lists based on selected Area
  const getCategoriesForArea = () => {
    if (area === 'familia') {
      return state.categories.map(c => c.name);
    }
    if (area === 'empresa') {
      return [
        'Pró-labore', 'Meta/Facebook Ads', 'Ferramentas', 'Contador', 
        'INSS', 'IR', 'Certificado digital', 'Comissão', 'Doação', 'Reserva da empresa', 'Outros'
      ];
    }
    if (area === 'cartao') {
      return ['Supermercado', 'Farmácia', 'Lazer', 'Assinaturas', 'Meta/Facebook Ads', 'Outros'];
    }
    if (area === 'meta') {
      return state.goals.map(g => g.name);
    }
    if (area === 'patrimonio') {
      return ['Aluguel recebido', 'Aporte Reserva', 'Criptomoedas', 'Ações', 'Outros'];
    }
    return ['Outros'];
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsedAmount = parseFloat(amount);
    if (isNaN(parsedAmount) || parsedAmount <= 0) {
      alert("Por favor, digite um valor válido maior que zero.");
      return;
    }

    onAddTransaction({
      date,
      amount: parsedAmount,
      category,
      type,
      area,
      paymentMethod,
      observation: observation.trim() || undefined
    });

    // Reset some defaults
    setAmount('');
    setObservation('');
    onClose();
  };

  // Adjust default category when Area changes
  const handleAreaChange = (newArea: Transaction['area']) => {
    setArea(newArea);
    if (newArea === 'familia') {
      setCategory('Supermercado');
      setPaymentMethod('Cartão de Crédito');
    } else if (newArea === 'empresa') {
      setCategory('Meta/Facebook Ads');
      setPaymentMethod('Conta PJ / PIX');
      setType('despesa');
    } else if (newArea === 'cartao') {
      setCategory('Supermercado');
      setPaymentMethod('Cartão de Crédito');
      setType('despesa');
    } else if (newArea === 'meta') {
      setCategory(state.goals[0]?.name || 'Viagem');
      setPaymentMethod('PIX / Transferência');
      setType('despesa');
    } else if (newArea === 'patrimonio') {
      setCategory('Aluguel recebido');
      setPaymentMethod('Depósito / PIX');
      setType('receita');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fadeIn">
      
      <div className="w-full max-w-sm bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100 flex flex-col max-h-[90vh]">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between p-4 bg-gray-50 border-b border-gray-100">
          <div className="flex items-center gap-1.5 text-gray-900">
            <Sparkles className="w-4 h-4 text-brand-green" />
            <span className="font-bold font-display text-sm">Registrar Novo Lançamento</span>
          </div>
          <button 
            onClick={onClose}
            className="p-1 rounded-lg text-gray-400 hover:text-gray-900 hover:bg-gray-100"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <form onSubmit={handleSubmit} className="p-4 space-y-4 overflow-y-auto flex-1 text-xs">
          
          {/* Quick toggle: Income vs Expense */}
          <div className="grid grid-cols-2 gap-1 bg-gray-100 p-1 rounded-xl">
            <button
              type="button"
              onClick={() => setType('despesa')}
              className={`py-1.5 rounded-lg font-bold text-center transition-all ${
                type === 'despesa' ? 'bg-white text-brand-red shadow-xs' : 'text-gray-500'
              }`}
            >
              Despesa (-)
            </button>
            <button
              type="button"
              onClick={() => setType('receita')}
              className={`py-1.5 rounded-lg font-bold text-center transition-all ${
                type === 'receita' ? 'bg-white text-brand-green shadow-xs' : 'text-gray-500'
              }`}
            >
              Receita (+)
            </button>
          </div>

          {/* Amount field */}
          <div className="space-y-1">
            <label className="block text-[10px] text-gray-400 font-bold uppercase tracking-wider">Valor (R$)</label>
            <div className="relative">
              <span className="absolute left-3.5 top-2.5 text-sm font-bold text-gray-400">R$</span>
              <input
                type="number"
                step="0.01"
                placeholder="0,00"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full pl-9 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-xl font-bold text-base focus:outline-hidden text-gray-900"
                required
                autoFocus
              />
            </div>
          </div>

          {/* Area Field */}
          <div className="space-y-1">
            <label className="block text-[10px] text-gray-400 font-bold uppercase tracking-wider">Área Destino</label>
            <select
              value={area}
              onChange={(e) => handleAreaChange(e.target.value as Transaction['area'])}
              className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-xl font-semibold"
            >
              <option value="familia">Família / Pessoal</option>
              <option value="empresa">Empresa (D&V Comunicação)</option>
              <option value="cartao">Cartão de Crédito (Nubank)</option>
              <option value="meta">Metas / Sonhos (Aportes)</option>
              <option value="patrimonio">Patrimônio / Investimentos</option>
            </select>
          </div>

          {/* Category Field */}
          <div className="space-y-1">
            <label className="block text-[10px] text-gray-400 font-bold uppercase tracking-wider">Categoria / Lançamento</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-xl font-semibold"
            >
              {getCategoriesForArea().map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          {/* Form and Date Grid */}
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="block text-[10px] text-gray-400 font-bold uppercase tracking-wider">Data</label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-xl font-semibold"
                required
              />
            </div>

            <div className="space-y-1">
              <label className="block text-[10px] text-gray-400 font-bold uppercase tracking-wider">Meio de Pagamento</label>
              <select
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value)}
                className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-xl font-semibold"
              >
                <option value="Cartão de Crédito">Cartão Nubank</option>
                <option value="PIX">PIX</option>
                <option value="Dinheiro">Dinheiro Espécie</option>
                <option value="Boleto">Boleto Bancário</option>
                <option value="Débito Automático">Débito Automático</option>
                <option value="Transferência">TED/DOC</option>
              </select>
            </div>
          </div>

          {/* Observation Field */}
          <div className="space-y-1">
            <label className="block text-[10px] text-gray-400 font-bold uppercase tracking-wider">Observações (Opcional)</label>
            <input
              type="text"
              placeholder="Ex: Almoço de domingo, compras mercado"
              value={observation}
              onChange={(e) => setObservation(e.target.value)}
              className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-xl font-semibold"
            />
          </div>

          {/* Submit button */}
          <button
            type="submit"
            className="w-full py-3 bg-brand-green hover:bg-brand-green-hover text-white rounded-xl text-xs font-bold mt-2 shadow-sm transition-colors"
          >
            Confirmar Lançamento
          </button>
        </form>
      </div>

    </div>
  );
}
