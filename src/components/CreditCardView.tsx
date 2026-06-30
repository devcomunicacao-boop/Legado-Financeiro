import React, { useState } from 'react';
import { 
  CreditCard as CardIcon, 
  Sparkles, 
  Calendar, 
  ShieldCheck, 
  HelpCircle, 
  ChevronRight, 
  Plus, 
  Layers, 
  TrendingUp, 
  Coins, 
  ArrowRight,
  AlertTriangle,
  Users,
  Briefcase,
  Target,
  Clock,
  CircleDot
} from 'lucide-react';
import { AppState, CreditCard } from '../types';

interface CreditCardViewProps {
  state: AppState;
  onUpdateCard: (updatedCard: Partial<CreditCard>) => void;
  onOpenQuickEntry: (defaultArea?: string) => void;
}

export default function CreditCardView({ state, onUpdateCard, onOpenQuickEntry }: CreditCardViewProps) {
  const card = state.creditCard;
  const [isEditingLimits, setIsEditingLimits] = useState(false);
  const [recLimitInput, setRecLimitInput] = useState(card.recommendedLimit.toString());
  const [cashbackInput, setCashbackInput] = useState(card.cashback.toString());

  // Calculates total card current expenditure (sum of splits)
  const totalSpentOnCard = Object.values(card.splits).reduce((acc, val) => acc + val, 0);
  const remainingRealLimit = card.realLimit - totalSpentOnCard;
  
  // recommended limit progress
  const recommendedLimitPct = card.recommendedLimit > 0 ? (totalSpentOnCard / card.recommendedLimit) * 100 : 0;

  const handleSaveLimits = () => {
    const recNum = parseFloat(recLimitInput);
    const cbNum = parseFloat(cashbackInput);
    onUpdateCard({
      recommendedLimit: isNaN(recNum) ? card.recommendedLimit : recNum,
      cashback: isNaN(cbNum) ? card.cashback : cbNum
    });
    setIsEditingLimits(false);
  };

  // Splits list for visual progress indicators
  const splitDetails = [
    { key: 'familia', label: 'Família', value: card.splits.familia, color: 'bg-emerald-500', icon: <Users className="w-3.5 h-3.5" /> },
    { key: 'empresa', label: 'Empresa', value: card.splits.empresa, color: 'bg-indigo-500', icon: <Briefcase className="w-3.5 h-3.5" /> },
    { key: 'parcelados', label: 'Parcelas Temporárias', value: card.splits.parcelados, color: 'bg-amber-500', icon: <Clock className="w-3.5 h-3.5" /> },
    { key: 'metas', label: 'Aportes Metas', value: card.splits.metas, color: 'bg-blue-500', icon: <Target className="w-3.5 h-3.5" /> },
    { key: 'outros', label: 'Outros Gastos', value: card.splits.outros, color: 'bg-gray-400', icon: <HelpCircle className="w-3.5 h-3.5" /> },
  ];

  return (
    <div className="space-y-6" id="credit-card-view-root">
      
      {/* Visual Premium Nubank Mock Card */}
      <div 
        className="relative overflow-hidden rounded-2xl p-6 text-white shadow-xl flex flex-col justify-between h-48 bg-gradient-to-br from-[#8a05be] to-[#510074] border border-purple-400/20"
        id="nubank-mock-card"
      >
        {/* Card elements shine */}
        <div className="absolute top-0 right-0 w-36 h-36 bg-white/5 rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-48 h-20 bg-purple-300/10 rounded-full blur-xl pointer-events-none"></div>

        <div className="flex justify-between items-start">
          <div className="space-y-1">
            <span className="text-[10px] font-bold tracking-widest text-purple-200 uppercase">Nubank Platinum</span>
            <h3 className="text-lg font-bold tracking-tight font-display">PROJETO LEGADO</h3>
          </div>
          {/* Nubank stylized visual logo */}
          <div className="flex items-center gap-1 bg-white/10 px-2.5 py-1 rounded-lg text-xs font-black tracking-tighter">
            <span>nu</span>
          </div>
        </div>

        {/* Chip & contactless mock icon */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-6 bg-amber-400/80 rounded-sm border border-amber-300/50 relative overflow-hidden flex items-center justify-center">
            <div className="absolute inset-0 grid grid-cols-3 grid-rows-3 opacity-40">
              <div className="border border-gray-800/20"></div>
              <div className="border border-gray-800/20"></div>
              <div className="border border-gray-800/20"></div>
              <div className="border border-gray-800/20"></div>
              <div className="border border-gray-800/20"></div>
              <div className="border border-gray-800/20"></div>
              <div className="border border-gray-800/20"></div>
              <div className="border border-gray-800/20"></div>
              <div className="border border-gray-800/20"></div>
            </div>
          </div>
          <CircleDot className="w-4 h-4 text-purple-200 opacity-60 rotate-45" />
        </div>

        <div className="flex justify-between items-end">
          <div className="space-y-0.5">
            <span className="text-[9px] opacity-70 block uppercase tracking-wider">Fatura Atual</span>
            <p className="text-xl font-bold font-display tracking-tight">R$ {totalSpentOnCard.toLocaleString('pt-BR')}</p>
          </div>
          <div className="text-right text-[10px] space-y-0.5 text-purple-200">
            <p>Fechamento: <strong>27/28</strong></p>
            <p>Vencimento: <strong>Dia 04</strong></p>
          </div>
        </div>
      </div>

      {/* Recommended Limit Tracking Banner */}
      <div className="p-4 bg-white rounded-2xl border border-gray-100 premium-card space-y-3">
        <div className="flex items-start justify-between">
          <div>
            <span className="text-[10px] text-gray-400 uppercase tracking-wider font-bold">Orçamento Recomendado do Mês</span>
            {isEditingLimits ? (
              <div className="flex gap-2 items-center mt-1">
                <input
                  type="number"
                  value={recLimitInput}
                  onChange={(e) => setRecLimitInput(e.target.value)}
                  className="w-24 p-1.5 bg-gray-50 border border-gray-200 rounded-lg text-xs font-bold"
                />
                <button onClick={handleSaveLimits} className="px-2.5 py-1.5 bg-brand-green text-white rounded-lg text-xs font-bold">
                  Salvar
                </button>
                <button onClick={() => setIsEditingLimits(false)} className="px-2.5 py-1.5 bg-gray-100 text-gray-500 rounded-lg text-xs font-bold">
                  Sair
                </button>
              </div>
            ) : (
              <div className="flex items-baseline gap-1 mt-1">
                <p className="text-base font-bold text-gray-900">R$ {card.recommendedLimit.toLocaleString('pt-BR')}</p>
                <button 
                  onClick={() => {
                    setRecLimitInput(card.recommendedLimit.toString());
                    setIsEditingLimits(true);
                  }}
                  className="text-[10px] text-brand-blue hover:underline font-semibold ml-2"
                >
                  Ajustar
                </button>
              </div>
            )}
          </div>
          
          <div className="text-right">
            <span className="text-[10px] text-gray-400 uppercase tracking-wider block font-bold">Limite Real Nubank</span>
            <p className="text-xs font-bold text-gray-600 mt-1">R$ {card.realLimit.toLocaleString('pt-BR')}</p>
          </div>
        </div>

        {/* Progress regarding recommendation */}
        <div className="space-y-1.5 pt-1">
          <div className="flex justify-between text-[10px]">
            <span className="text-gray-400">Progresso do recomendado:</span>
            <span className={`font-bold ${recommendedLimitPct >= 100 ? 'text-brand-red' : recommendedLimitPct >= 80 ? 'text-amber-500' : 'text-brand-green'}`}>
              {recommendedLimitPct.toFixed(0)}%
            </span>
          </div>
          <div className="w-full bg-gray-100 h-1.5 rounded-full overflow-hidden">
            <div 
              className={`h-full rounded-full transition-all duration-300 ${
                recommendedLimitPct >= 100 ? 'bg-brand-red' : recommendedLimitPct >= 80 ? 'bg-amber-500' : 'bg-brand-green'
              }`}
              style={{ width: `${Math.min(100, recommendedLimitPct)}%` }}
            />
          </div>
          
          {recommendedLimitPct >= 100 ? (
            <p className="text-[9px] text-brand-red font-bold flex items-center gap-1 pt-0.5">
              <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
              <span>Você ultrapassou o limite financeiro recomendado do cartão!</span>
            </p>
          ) : recommendedLimitPct >= 80 ? (
            <p className="text-[9px] text-amber-500 font-bold flex items-center gap-1 pt-0.5">
              <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
              <span>Atenção: A fatura atingiu 80% do limite mensal recomendado.</span>
            </p>
          ) : (
            <p className="text-[9px] text-brand-green font-medium flex items-center gap-1 pt-0.5">
              <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
              <span>Gasto no cartão dentro do planejado recomendado.</span>
            </p>
          )}
        </div>
      </div>

      {/* Credit Card Cashback Display */}
      <div className="p-3 bg-purple-50 rounded-xl border border-purple-100 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="p-2 bg-purple-100 text-purple-800 rounded-lg">
            <Coins className="w-4 h-4" />
          </div>
          <div>
            <h5 className="text-[11px] font-bold text-purple-950">Acúmulo de Cashback</h5>
            <p className="text-[9px] text-purple-700">Cashback gerado no Nubank este mês</p>
          </div>
        </div>
        <strong className="text-purple-950 text-sm">R$ {card.cashback.toLocaleString('pt-BR')}</strong>
      </div>

      {/* Card Expenses Split Allocation */}
      <div className="bg-white rounded-2xl border border-gray-100 p-4 space-y-4" id="card-splits-allocation">
        <div className="flex items-center justify-between border-b border-gray-50 pb-2">
          <div>
            <h4 className="text-xs font-bold text-gray-800 uppercase tracking-wider font-display">Distribuição por Área</h4>
            <p className="text-[10px] text-gray-400">Separação obrigatória de gastos do cartão</p>
          </div>
          <span className="text-[11px] font-bold text-purple-800 bg-purple-50 px-2 py-0.5 rounded-full">
            Fatura: R$ {totalSpentOnCard.toLocaleString('pt-BR')}
          </span>
        </div>

        {/* Render Splits */}
        <div className="space-y-4">
          {splitDetails.map(split => {
            const pct = totalSpentOnCard > 0 ? (split.value / totalSpentOnCard) * 100 : 0;
            return (
              <div key={split.key} className="space-y-1">
                <div className="flex justify-between text-xs font-semibold text-gray-700">
                  <div className="flex items-center gap-1.5">
                    <span className="text-gray-400 shrink-0">{split.icon}</span>
                    <span>{split.label}</span>
                  </div>
                  <span>
                    R$ {split.value.toLocaleString('pt-BR')} ({pct.toFixed(0)}%)
                  </span>
                </div>
                <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
                  <div 
                    className={`h-full rounded-full ${split.color}`}
                    style={{ width: `${Math.min(100, pct)}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom info banner about discipline */}
      <div className="p-3.5 bg-amber-50 rounded-xl border border-amber-100">
        <h5 className="text-[11px] font-bold text-amber-950 flex items-center gap-1">
          <AlertTriangle className="w-3.5 h-3.5 text-amber-600 shrink-0" /> Regra do Orçamento Inteligente
        </h5>
        <p className="text-[9px] text-amber-800 leading-normal mt-0.5">
          Evite misturar gastos da empresa com gastos da família no cartão. Os gastos faturados para a empresa <strong>{state.business.name}</strong> devem ser sempre separados nos lançamentos para preservar a margem de lucro.
        </p>
      </div>

      {/* Button to register Card transaction */}
      <div className="flex justify-end pt-1">
        <button
          onClick={() => onOpenQuickEntry('Cartão de Crédito')}
          className="flex items-center gap-1.5 px-3.5 py-2.5 bg-purple-800 hover:bg-purple-900 text-white rounded-xl text-xs font-bold shadow-md transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>Lançar Gasto no Nubank</span>
        </button>
      </div>
    </div>
  );
}
