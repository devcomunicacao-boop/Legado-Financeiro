import React, { useState } from 'react';
import { 
  Briefcase, 
  TrendingUp, 
  Target, 
  Users, 
  CheckCircle2, 
  ArrowUpRight, 
  ArrowDownLeft, 
  Percent, 
  DollarSign, 
  Megaphone, 
  Wrench, 
  FileText, 
  Heart, 
  Coins, 
  Plus, 
  ChevronRight,
  Calculator,
  Save,
  Undo
} from 'lucide-react';
import { AppState, BusinessFinances } from '../types';

interface BusinessViewProps {
  state: AppState;
  onUpdateBusiness: (updatedBusiness: Partial<BusinessFinances>) => void;
  onOpenQuickEntry: (defaultCategory?: string) => void;
}

export default function BusinessView({ state, onUpdateBusiness, onOpenQuickEntry }: BusinessViewProps) {
  const biz = state.business;
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState<BusinessFinances>({ ...biz });

  const handleStartEdit = () => {
    setFormData({ ...state.business });
    setIsEditing(true);
  };

  const handleCancel = () => {
    setIsEditing(false);
  };

  const handleSave = () => {
    onUpdateBusiness(formData);
    setIsEditing(false);
  };

  const handleInputChange = (field: keyof BusinessFinances, val: string) => {
    const num = parseFloat(val);
    setFormData(prev => ({
      ...prev,
      [field]: isNaN(num) ? 0 : num
    }));
  };

  // Calculations for company
  // Total expenses of D&V Comunicação are the sum of:
  // proLabore + facebookAds + tools + accountant + inss + ir + digitalCertificate + commission + donation + businessReserve + otherExpenses
  const totalBusinessExpenses = 
    biz.proLabore + 
    biz.facebookAds + 
    biz.tools + 
    biz.accountant + 
    biz.inss + 
    biz.ir + 
    biz.digitalCertificate + 
    biz.commission + 
    biz.donation + 
    biz.businessReserve + 
    biz.otherExpenses;

  const netProfit = biz.currentRevenue - totalBusinessExpenses;
  const profitMargin = biz.currentRevenue > 0 ? (netProfit / biz.currentRevenue) * 100 : 0;
  const averageTicket = biz.activeClients > 0 ? (biz.currentRevenue / biz.activeClients) : 0;

  // Revenue gap to goal
  const revenueGap = Math.max(0, biz.revenueGoal - biz.currentRevenue);
  const revenueProgress = biz.revenueGoal > 0 ? (biz.currentRevenue / biz.revenueGoal) * 100 : 0;

  // Clients gap to goal
  const clientsGap = Math.max(0, biz.clientsGoal - biz.activeClients);
  const clientsProgress = biz.clientsGoal > 0 ? (biz.activeClients / biz.clientsGoal) * 100 : 0;

  // Business specific transactions list
  const businessTransactions = state.transactions.filter(t => t.area === 'empresa');

  return (
    <div className="space-y-6" id="business-view-root">
      {/* Header Info */}
      <div className="flex items-center justify-between">
        <div>
          <span className="text-[10px] bg-indigo-50 text-indigo-700 font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">Empresa</span>
          <h2 className="text-xl font-bold font-display text-gray-900 mt-1">{biz.name}</h2>
          <p className="text-xs text-gray-500">Controle financeiro do seu negócio próprio</p>
        </div>
        <div className="flex gap-2">
          {!isEditing ? (
            <button
              onClick={handleStartEdit}
              className="px-3.5 py-2 border border-gray-200 bg-white hover:bg-gray-50 text-gray-700 rounded-xl text-xs font-semibold shadow-xs transition-all"
            >
              Editar Dados
            </button>
          ) : (
            <div className="flex gap-1">
              <button
                onClick={handleSave}
                className="flex items-center gap-1 px-3 py-2 bg-brand-green hover:bg-brand-green-hover text-white rounded-xl text-xs font-semibold transition-all"
              >
                <Save className="w-3.5 h-3.5" />
                <span>Salvar</span>
              </button>
              <button
                onClick={handleCancel}
                className="flex items-center gap-1 px-3 py-2 bg-gray-100 hover:bg-gray-200 text-gray-600 rounded-xl text-xs font-semibold transition-all"
              >
                <Undo className="w-3.5 h-3.5" />
                <span>Sair</span>
              </button>
            </div>
          )}
        </div>
      </div>

      {isEditing ? (
        /* Edit Mode Form Card */
        <div className="p-4 bg-white rounded-2xl border border-indigo-100 space-y-4" id="business-edit-form">
          <h3 className="text-xs font-bold text-gray-900 uppercase tracking-wider font-display">Editar Parâmetros da Empresa</h3>
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div>
              <label className="block text-[10px] text-gray-400 font-bold mb-1 uppercase">Faturamento Mensal (R$)</label>
              <input
                type="number"
                value={formData.currentRevenue || ''}
                onChange={(e) => handleInputChange('currentRevenue', e.target.value)}
                className="w-full p-2 bg-gray-50 border border-gray-200 rounded-lg font-bold"
              />
            </div>
            <div>
              <label className="block text-[10px] text-gray-400 font-bold mb-1 uppercase">Meta Faturamento (R$)</label>
              <input
                type="number"
                value={formData.revenueGoal || ''}
                onChange={(e) => handleInputChange('revenueGoal', e.target.value)}
                className="w-full p-2 bg-gray-50 border border-gray-200 rounded-lg font-bold"
              />
            </div>
            <div>
              <label className="block text-[10px] text-gray-400 font-bold mb-1 uppercase">Clientes Ativos</label>
              <input
                type="number"
                value={formData.activeClients || ''}
                onChange={(e) => handleInputChange('activeClients', e.target.value)}
                className="w-full p-2 bg-gray-50 border border-gray-200 rounded-lg font-bold"
              />
            </div>
            <div>
              <label className="block text-[10px] text-gray-400 font-bold mb-1 uppercase">Meta Clientes</label>
              <input
                type="number"
                value={formData.clientsGoal || ''}
                onChange={(e) => handleInputChange('clientsGoal', e.target.value)}
                className="w-full p-2 bg-gray-50 border border-gray-200 rounded-lg font-bold"
              />
            </div>

            <div className="col-span-2 border-t border-gray-100 pt-3">
              <h4 className="text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-2">Despesas e Alocações</h4>
            </div>

            <div>
              <label className="block text-[10px] text-gray-400 font-bold mb-1 uppercase">Pró-labore (R$)</label>
              <input
                type="number"
                value={formData.proLabore || ''}
                onChange={(e) => handleInputChange('proLabore', e.target.value)}
                className="w-full p-2 bg-gray-50 border border-gray-200 rounded-lg font-bold"
              />
            </div>
            <div>
              <label className="block text-[10px] text-gray-400 font-bold mb-1 uppercase">Meta/Facebook Ads (R$)</label>
              <input
                type="number"
                value={formData.facebookAds || ''}
                onChange={(e) => handleInputChange('facebookAds', e.target.value)}
                className="w-full p-2 bg-gray-50 border border-gray-200 rounded-lg font-bold"
              />
            </div>
            <div>
              <label className="block text-[10px] text-gray-400 font-bold mb-1 uppercase">Ferramentas SaaS (R$)</label>
              <input
                type="number"
                value={formData.tools || ''}
                onChange={(e) => handleInputChange('tools', e.target.value)}
                className="w-full p-2 bg-gray-50 border border-gray-200 rounded-lg font-bold"
              />
            </div>
            <div>
              <label className="block text-[10px] text-gray-400 font-bold mb-1 uppercase">Contador (R$)</label>
              <input
                type="number"
                value={formData.accountant || ''}
                onChange={(e) => handleInputChange('accountant', e.target.value)}
                className="w-full p-2 bg-gray-50 border border-gray-200 rounded-lg font-bold"
              />
            </div>
            <div>
              <label className="block text-[10px] text-gray-400 font-bold mb-1 uppercase">INSS (R$)</label>
              <input
                type="number"
                value={formData.inss || ''}
                onChange={(e) => handleInputChange('inss', e.target.value)}
                className="w-full p-2 bg-gray-50 border border-gray-200 rounded-lg font-bold"
              />
            </div>
            <div>
              <label className="block text-[10px] text-gray-400 font-bold mb-1 uppercase">IR (R$)</label>
              <input
                type="number"
                value={formData.ir || ''}
                onChange={(e) => handleInputChange('ir', e.target.value)}
                className="w-full p-2 bg-gray-50 border border-gray-200 rounded-lg font-bold"
              />
            </div>
            <div>
              <label className="block text-[10px] text-gray-400 font-bold mb-1 uppercase">Certificado Digital (R$)</label>
              <input
                type="number"
                value={formData.digitalCertificate || ''}
                onChange={(e) => handleInputChange('digitalCertificate', e.target.value)}
                className="w-full p-2 bg-gray-50 border border-gray-200 rounded-lg font-bold"
              />
            </div>
            <div>
              <label className="block text-[10px] text-gray-400 font-bold mb-1 uppercase">Comissão (R$)</label>
              <input
                type="number"
                value={formData.commission || ''}
                onChange={(e) => handleInputChange('commission', e.target.value)}
                className="w-full p-2 bg-gray-50 border border-gray-200 rounded-lg font-bold"
              />
            </div>
            <div>
              <label className="block text-[10px] text-gray-400 font-bold mb-1 uppercase">Doação (R$)</label>
              <input
                type="number"
                value={formData.donation || ''}
                onChange={(e) => handleInputChange('donation', e.target.value)}
                className="w-full p-2 bg-gray-50 border border-gray-200 rounded-lg font-bold"
              />
            </div>
            <div>
              <label className="block text-[10px] text-gray-400 font-bold mb-1 uppercase">Reserva Empresa (R$)</label>
              <input
                type="number"
                value={formData.businessReserve || ''}
                onChange={(e) => handleInputChange('businessReserve', e.target.value)}
                className="w-full p-2 bg-gray-50 border border-gray-200 rounded-lg font-bold"
              />
            </div>
          </div>
          <button
            onClick={handleSave}
            className="w-full py-2.5 bg-brand-blue text-white rounded-xl text-xs font-bold shadow-sm flex items-center justify-center gap-1"
          >
            <Save className="w-4 h-4" />
            <span>Salvar Parâmetros</span>
          </button>
        </div>
      ) : (
        /* Read Mode Dashboard */
        <div className="space-y-4" id="business-stats-view">
          {/* Main Indicators Banner */}
          <div className="grid grid-cols-2 gap-3">
            <div className="p-4 bg-white rounded-2xl border border-gray-100 premium-card">
              <span className="text-[10px] text-gray-400 uppercase tracking-wider font-bold">Faturamento Atual</span>
              <p className="text-xl font-bold font-display text-gray-900 mt-1">
                R$ {biz.currentRevenue.toLocaleString('pt-BR')}
              </p>
              <div className="mt-3 space-y-1">
                <div className="flex justify-between text-[9px] text-gray-400">
                  <span>Progresso da meta</span>
                  <span className="font-bold">{revenueProgress.toFixed(0)}%</span>
                </div>
                <div className="w-full bg-gray-100 h-1 rounded-full overflow-hidden">
                  <div className="h-full bg-indigo-600 rounded-full" style={{ width: `${Math.min(100, revenueProgress)}%` }} />
                </div>
                {revenueGap > 0 ? (
                  <p className="text-[9px] text-indigo-700 font-medium">Faltam R$ {revenueGap.toLocaleString('pt-BR')} para a meta</p>
                ) : (
                  <p className="text-[9px] text-brand-green font-bold flex items-center gap-0.5">
                    <CheckCircle2 className="w-3 h-3" /> Meta de faturamento batida!
                  </p>
                )}
              </div>
            </div>

            <div className="p-4 bg-white rounded-2xl border border-gray-100 premium-card">
              <span className="text-[10px] text-gray-400 uppercase tracking-wider font-bold">Lucro Líquido Real</span>
              <p className={`text-xl font-bold font-display mt-1 ${netProfit >= 0 ? 'text-brand-green' : 'text-brand-red'}`}>
                R$ {netProfit.toLocaleString('pt-BR')}
              </p>
              <div className="mt-3 space-y-1">
                <div className="flex justify-between text-[9px] text-gray-400">
                  <span>Margem Líquida</span>
                  <span className="font-bold">{profitMargin.toFixed(1)}%</span>
                </div>
                <div className="w-full bg-gray-100 h-1 rounded-full overflow-hidden">
                  <div 
                    className={`h-full rounded-full ${profitMargin >= 20 ? 'bg-brand-green' : 'bg-amber-500'}`} 
                    style={{ width: `${Math.min(100, Math.max(0, profitMargin))}%` }} 
                  />
                </div>
                <p className="text-[9px] text-gray-500">
                  Despesas totais: R$ {totalBusinessExpenses.toLocaleString('pt-BR')}
                </p>
              </div>
            </div>
          </div>

          {/* Client Targets Widget */}
          <div className="p-4 bg-white rounded-2xl border border-gray-100 premium-card grid grid-cols-2 gap-4">
            <div className="space-y-1.5 border-r border-gray-100 pr-2">
              <div className="flex items-center gap-1 text-gray-400 text-[10px] font-bold uppercase tracking-wider">
                <Users className="w-3.5 h-3.5 text-brand-blue" />
                <span>Clientes Ativos</span>
              </div>
              <p className="text-xl font-bold text-gray-900">{biz.activeClients} / {biz.clientsGoal}</p>
              <div className="w-full bg-gray-100 h-1 rounded-full overflow-hidden mt-1">
                <div className="h-full bg-brand-blue rounded-full" style={{ width: `${Math.min(100, clientsProgress)}%` }} />
              </div>
              {clientsGap > 0 ? (
                <span className="text-[9px] text-gray-500">Faltam {clientsGap} cliente(s) para a meta</span>
              ) : (
                <span className="text-[9px] text-brand-green font-semibold">Meta de carteira atingida!</span>
              )}
            </div>

            <div className="space-y-1.5 pl-2 flex flex-col justify-center">
              <div className="flex items-center gap-1 text-gray-400 text-[10px] font-bold uppercase tracking-wider">
                <Calculator className="w-3.5 h-3.5 text-brand-green" />
                <span>Ticket Médio</span>
              </div>
              <p className="text-xl font-bold text-gray-900">
                R$ {averageTicket.toLocaleString('pt-BR')}
              </p>
              <span className="text-[9px] text-gray-400 leading-none">Média recebida por cliente ativo</span>
            </div>
          </div>

          {/* Business Expenses list layout */}
          <div className="bg-white rounded-2xl border border-gray-100 p-4 space-y-3" id="business-allocated-expenses">
            <div className="flex items-center justify-between border-b border-gray-50 pb-2">
              <h4 className="text-xs font-bold text-gray-800 uppercase tracking-wider font-display">Alocação de Custos</h4>
              <span className="text-[10px] text-gray-400">Total: R$ {totalBusinessExpenses.toLocaleString('pt-BR')}</span>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-1">
              <div className="flex justify-between items-center text-xs p-1.5 bg-gray-50 rounded-lg">
                <span className="text-gray-500 font-medium flex items-center gap-1">
                  <div className="w-2 h-2 rounded-full bg-emerald-500"></div> Pró-labore
                </span>
                <strong className="text-gray-900">R$ {biz.proLabore.toLocaleString('pt-BR')}</strong>
              </div>
              <div className="flex justify-between items-center text-xs p-1.5 bg-gray-50 rounded-lg">
                <span className="text-gray-500 font-medium flex items-center gap-1">
                  <div className="w-2 h-2 rounded-full bg-blue-500"></div> Facebook Ads
                </span>
                <strong className="text-gray-900">R$ {biz.facebookAds.toLocaleString('pt-BR')}</strong>
              </div>
              <div className="flex justify-between items-center text-xs p-1.5 bg-gray-50 rounded-lg">
                <span className="text-gray-500 font-medium flex items-center gap-1">
                  <div className="w-2 h-2 rounded-full bg-indigo-500"></div> Ferramentas
                </span>
                <strong className="text-gray-900">R$ {biz.tools.toLocaleString('pt-BR')}</strong>
              </div>
              <div className="flex justify-between items-center text-xs p-1.5 bg-gray-50 rounded-lg">
                <span className="text-gray-500 font-medium flex items-center gap-1">
                  <div className="w-2 h-2 rounded-full bg-amber-500"></div> Contador
                </span>
                <strong className="text-gray-900">R$ {biz.accountant.toLocaleString('pt-BR')}</strong>
              </div>
              <div className="flex justify-between items-center text-xs p-1.5 bg-gray-50 rounded-lg">
                <span className="text-gray-500 font-medium flex items-center gap-1">
                  <div className="w-2 h-2 rounded-full bg-gray-400"></div> INSS / IR
                </span>
                <strong className="text-gray-900">R$ {(biz.inss + biz.ir).toLocaleString('pt-BR')}</strong>
              </div>
              <div className="flex justify-between items-center text-xs p-1.5 bg-gray-50 rounded-lg">
                <span className="text-gray-500 font-medium flex items-center gap-1">
                  <div className="w-2 h-2 rounded-full bg-purple-500"></div> Cert. Digital
                </span>
                <strong className="text-gray-900">R$ {biz.digitalCertificate.toLocaleString('pt-BR')}</strong>
              </div>
              <div className="flex justify-between items-center text-xs p-1.5 bg-gray-50 rounded-lg">
                <span className="text-gray-500 font-medium flex items-center gap-1">
                  <div className="w-2 h-2 rounded-full bg-teal-500"></div> Comissão
                </span>
                <strong className="text-gray-900">R$ {biz.commission.toLocaleString('pt-BR')}</strong>
              </div>
              <div className="flex justify-between items-center text-xs p-1.5 bg-gray-50 rounded-lg">
                <span className="text-gray-500 font-medium flex items-center gap-1">
                  <div className="w-2 h-2 rounded-full bg-red-400"></div> Doações
                </span>
                <strong className="text-gray-900">R$ {biz.donation.toLocaleString('pt-BR')}</strong>
              </div>
            </div>

            <div className="p-3 bg-indigo-50/70 border border-indigo-100 rounded-xl flex justify-between items-center text-xs">
              <span className="font-semibold text-indigo-900 flex items-center gap-1.5">
                <Coins className="w-4 h-4 text-indigo-600" />
                Reserva Acumulada Empresa
              </span>
              <strong className="text-indigo-900 text-sm">R$ {biz.businessReserve.toLocaleString('pt-BR')}</strong>
            </div>
          </div>

          {/* Quick Transaction Entry for Empresa */}
          <div className="flex justify-end pt-1">
            <button
              onClick={() => onOpenQuickEntry('D&V Comunicação')}
              className="flex items-center gap-1.5 px-3 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold shadow-xs transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span>Registrar Faturamento/Custo</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
