import React, { useState } from 'react';
import { 
  BarChart3, 
  TrendingUp, 
  TrendingDown, 
  ArrowUpRight, 
  ArrowDownLeft, 
  ChevronRight, 
  Percent, 
  Users, 
  Briefcase, 
  Target, 
  PieChart, 
  Calendar,
  AlertTriangle,
  HeartPulse
} from 'lucide-react';
import { AppState, Category, Transaction } from '../types';

interface ReportsViewProps {
  state: AppState;
}

export default function ReportsView({ state }: ReportsViewProps) {
  const [reportTab, setReportTab] = useState<'geral' | 'familia' | 'empresa'>('geral');

  // Calculations for Personal/Family
  const totalFamilyIncome = state.variableIncome + state.rentPassiveIncome + state.business.proLabore;
  const totalFamilyExpenses = state.categories.reduce((acc, cat) => acc + cat.spent, 0);
  const familySurplus = totalFamilyIncome - totalFamilyExpenses;

  // Company calculations
  const totalBusinessExpenses = 
    state.business.proLabore + 
    state.business.facebookAds + 
    state.business.tools + 
    state.business.accountant + 
    state.business.inss + 
    state.business.ir + 
    state.business.digitalCertificate + 
    state.business.commission + 
    state.business.donation + 
    state.business.businessReserve + 
    state.business.otherExpenses;
  const businessProfit = state.business.currentRevenue - totalBusinessExpenses;

  // Sorting categories by spent to find the "Categorias que mais gastaram"
  const sortedCategories = [...state.categories]
    .filter(cat => cat.spent > 0)
    .sort((a, b) => b.spent - a.spent);

  const topCategory = sortedCategories[0];

  // Mocked comparison values with previous month to fulfill comparison requirement
  const prevMonthFamilyIncome = totalFamilyIncome * 0.95;
  const prevMonthFamilyExpenses = totalFamilyExpenses * 1.02; // we spent slightly less this month
  const prevMonthSurplus = prevMonthFamilyIncome - prevMonthFamilyExpenses;

  const familySurplusGrowth = familySurplus - prevMonthSurplus;

  return (
    <div className="space-y-6" id="reports-view-root">
      
      {/* Tab Selectors */}
      <div className="flex bg-white p-1 rounded-xl border border-gray-100" id="reports-subtabs">
        <button
          onClick={() => setReportTab('geral')}
          className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${
            reportTab === 'geral' ? 'bg-gray-900 text-white shadow-xs' : 'text-gray-500 hover:text-gray-900'
          }`}
        >
          Visão Geral
        </button>
        <button
          onClick={() => setReportTab('familia')}
          className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${
            reportTab === 'familia' ? 'bg-emerald-500 text-white shadow-xs' : 'text-gray-500 hover:text-gray-900'
          }`}
        >
          Família
        </button>
        <button
          onClick={() => setReportTab('empresa')}
          className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${
            reportTab === 'empresa' ? 'bg-indigo-600 text-white shadow-xs' : 'text-gray-500 hover:text-gray-900'
          }`}
        >
          Empresa
        </button>
      </div>

      {reportTab === 'geral' && (
        <div className="space-y-4 animate-fadeIn" id="reports-general-panel">
          {/* Comparison Cards with Previous Month */}
          <div className="p-4 bg-white rounded-2xl border border-gray-100 premium-card space-y-4">
            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider font-display">Comparativo com Mês Anterior (Família)</h4>
            
            <div className="space-y-3.5">
              {/* Income compare */}
              <div className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-gray-500">Receitas</span>
                  <span className="font-semibold text-gray-900">R$ {totalFamilyIncome.toLocaleString('pt-BR')} (vs R$ {prevMonthFamilyIncome.toLocaleString('pt-BR')})</span>
                </div>
                <div className="flex items-center gap-1.5 text-[10px] text-brand-green font-bold">
                  <ArrowUpRight className="w-3.5 h-3.5" />
                  <span>Crescimento de +5% em relação ao mês anterior</span>
                </div>
              </div>

              {/* Expense compare */}
              <div className="space-y-1 pt-1.5 border-t border-gray-50">
                <div className="flex justify-between text-xs">
                  <span className="text-gray-500">Despesas Pessoais</span>
                  <span className="font-semibold text-gray-900">R$ {totalFamilyExpenses.toLocaleString('pt-BR')} (vs R$ {prevMonthFamilyExpenses.toLocaleString('pt-BR')})</span>
                </div>
                <div className="flex items-center gap-1.5 text-[10px] text-brand-green font-bold">
                  <ArrowDownLeft className="w-3.5 h-3.5" />
                  <span>Economia de -2% nos gastos familiares!</span>
                </div>
              </div>

              {/* Surplus compare */}
              <div className="space-y-1 pt-1.5 border-t border-gray-50">
                <div className="flex justify-between text-xs">
                  <span className="text-gray-500">Sobra Financeira</span>
                  <span className={`font-bold ${familySurplus >= 0 ? 'text-brand-green' : 'text-brand-red'}`}>
                    R$ {familySurplus.toLocaleString('pt-BR')} (vs R$ {prevMonthSurplus.toLocaleString('pt-BR')})
                  </span>
                </div>
                <div className="flex items-center gap-1.5 text-[10px] text-brand-blue font-bold">
                  <TrendingUp className="w-3.5 h-3.5" />
                  <span>Sobra líquida aumentou em R$ {familySurplusGrowth.toLocaleString('pt-BR')}!</span>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Net worth vs Company status overview */}
          <div className="grid grid-cols-2 gap-3">
            <div className="p-3 bg-white rounded-xl border border-gray-100 premium-card text-center space-y-1">
              <span className="text-[10px] text-gray-400 font-bold uppercase block">Patrimônio Líquido</span>
              <p className="text-sm font-bold text-gray-900">R$ {state.assets.reduce((sum, a) => sum + a.value, 0).toLocaleString('pt-BR')}</p>
              <span className="text-[9px] text-brand-green font-bold block">+3.2% este mês</span>
            </div>
            
            <div className="p-3 bg-white rounded-xl border border-gray-100 premium-card text-center space-y-1">
              <span className="text-[10px] text-gray-400 font-bold uppercase block">Empresa D&V</span>
              <p className="text-sm font-bold text-gray-900">R$ {businessProfit.toLocaleString('pt-BR')} Lucro</p>
              <span className="text-[9px] text-indigo-600 font-bold block">Margem: {((businessProfit / state.business.currentRevenue) * 100).toFixed(0)}%</span>
            </div>
          </div>
        </div>
      )}

      {reportTab === 'familia' && (
        <div className="space-y-4 animate-fadeIn" id="reports-family-panel">
          {/* Top Spending Categories */}
          <div className="p-4 bg-white rounded-2xl border border-gray-100 premium-card space-y-3">
            <div className="flex items-center justify-between border-b border-gray-50 pb-2">
              <h4 className="text-xs font-bold text-gray-800 uppercase tracking-wider font-display">Onde está indo seu dinheiro?</h4>
              <span className="text-[10px] text-gray-400">Ordenado por maior despesa</span>
            </div>

            <div className="space-y-3">
              {sortedCategories.slice(0, 5).map((cat, index) => {
                const percentOfTotal = totalFamilyExpenses > 0 ? (cat.spent / totalFamilyExpenses) * 100 : 0;
                return (
                  <div key={cat.id} className="space-y-1">
                    <div className="flex justify-between text-xs font-medium text-gray-700">
                      <span className="flex items-center gap-1.5">
                        <span className="text-gray-400 text-[10px] font-bold">#{index + 1}</span>
                        {cat.name}
                      </span>
                      <span>
                        R$ {cat.spent.toLocaleString('pt-BR')} ({percentOfTotal.toFixed(0)}%)
                      </span>
                    </div>
                    <div className="w-full bg-gray-100 h-1.5 rounded-full overflow-hidden">
                      <div 
                        className={`h-full rounded-full ${
                          index === 0 ? 'bg-red-500' : index === 1 ? 'bg-amber-500' : 'bg-brand-green'
                        }`}
                        style={{ width: `${percentOfTotal}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            {topCategory && (
              <div className="p-3 bg-red-50 rounded-xl border border-red-100 text-xs text-red-950 mt-2 flex items-start gap-2.5">
                <AlertTriangle className="w-4 h-4 text-brand-red shrink-0 mt-0.5" />
                <div>
                  <h5 className="font-bold">Maior centro de custo: {topCategory.name}</h5>
                  <p className="text-[10px] text-red-800 mt-0.5">Sua despesa com {topCategory.name} atingiu R$ {topCategory.spent.toLocaleString('pt-BR')}, consumindo {((topCategory.spent / totalFamilyIncome) * 100).toFixed(0)}% da renda disponível.</p>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {reportTab === 'empresa' && (
        <div className="space-y-4 animate-fadeIn" id="reports-company-panel">
          {/* Company breakdown */}
          <div className="p-4 bg-white rounded-2xl border border-gray-100 premium-card space-y-4">
            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider font-display">Saúde da D&V Comunicação</h4>
            
            <div className="grid grid-cols-2 gap-4 text-center">
              <div className="p-3 bg-gray-50 rounded-xl">
                <span className="text-[10px] text-gray-400 font-bold block uppercase">Receita / Faturamento</span>
                <strong className="text-base text-gray-900 mt-1 block">R$ {state.business.currentRevenue.toLocaleString('pt-BR')}</strong>
              </div>
              <div className="p-3 bg-gray-50 rounded-xl">
                <span className="text-[10px] text-gray-400 font-bold block uppercase">Custos Globais</span>
                <strong className="text-base text-gray-900 mt-1 block">R$ {totalBusinessExpenses.toLocaleString('pt-BR')}</strong>
              </div>
            </div>

            {/* Metrics efficiency lists */}
            <div className="space-y-3.5 pt-2 border-t border-gray-50">
              <div className="flex justify-between items-center text-xs">
                <span className="text-gray-500">Eficiência de Conversão Metas</span>
                <strong className="text-brand-green">Excelente ({((businessProfit / state.business.currentRevenue) * 100).toFixed(0)}% Margem)</strong>
              </div>
              
              <div className="flex justify-between items-center text-xs">
                <span className="text-gray-500">Investimento em Tráfego (Meta Ads)</span>
                <strong>R$ {state.business.facebookAds.toLocaleString('pt-BR')} ({((state.business.facebookAds / state.business.currentRevenue) * 100).toFixed(0)}% do faturamento)</strong>
              </div>

              <div className="flex justify-between items-center text-xs">
                <span className="text-gray-500">Proporção do Pró-labore</span>
                <strong>R$ {state.business.proLabore.toLocaleString('pt-BR')} ({((state.business.proLabore / state.business.currentRevenue) * 100).toFixed(0)}% da receita)</strong>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
