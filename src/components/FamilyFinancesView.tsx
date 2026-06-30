import React, { useState } from 'react';
import { 
  ShoppingCart, 
  Pill, 
  Fuel, 
  Smile, 
  Globe, 
  Dog, 
  Zap, 
  Droplet, 
  Wifi, 
  Phone, 
  HeartPulse, 
  Dumbbell, 
  Tv, 
  Activity, 
  AppWindow, 
  Users, 
  ShieldAlert, 
  CarFront, 
  HelpCircle,
  AlertTriangle,
  Plus,
  Edit2,
  Check,
  X,
  Search,
  Filter,
  ArrowUpRight,
  ArrowDownLeft,
  DollarSign
} from 'lucide-react';
import { AppState, Category, Transaction } from '../types';

interface FamilyFinancesViewProps {
  state: AppState;
  onUpdateCategoryLimit: (categoryId: string, newLimit: number) => void;
  onOpenQuickEntry: (defaultCategory?: string) => void;
  onDeleteTransaction?: (transactionId: string) => void;
}

// Icon mapper helper
export const getCategoryIcon = (iconName: string, className = "w-5 h-5") => {
  switch (iconName) {
    case 'ShoppingCart': return <ShoppingCart className={className} />;
    case 'Pill': return <Pill className={className} />;
    case 'Fuel': return <Fuel className={className} />;
    case 'Smile': return <Smile className={className} />;
    case 'Globe': return <Globe className={className} />;
    case 'Dog': return <Dog className={className} />;
    case 'Zap': return <Zap className={className} />;
    case 'Droplet': return <Droplet className={className} />;
    case 'Wifi': return <Wifi className={className} />;
    case 'Phone': return <Phone className={className} />;
    case 'HeartPulse': return <HeartPulse className={className} />;
    case 'Dumbbell': return <Dumbbell className={className} />;
    case 'Tv': return <Tv className={className} />;
    case 'Activity': return <Activity className={className} />;
    case 'AppWindow': return <AppWindow className={className} />;
    case 'Users': return <Users className={className} />;
    case 'ShieldAlert': return <ShieldAlert className={className} />;
    case 'CarFront': return <CarFront className={className} />;
    default: return <HelpCircle className={className} />;
  }
};

export default function FamilyFinancesView({ state, onUpdateCategoryLimit, onOpenQuickEntry, onDeleteTransaction }: FamilyFinancesViewProps) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingLimit, setEditingLimit] = useState<string>('');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'warning' | 'exceeded'>('all');

  // Filter categories
  const filteredCategories = state.categories.filter(cat => {
    const matchesSearch = cat.name.toLowerCase().includes(searchTerm.toLowerCase());
    const progress = cat.limit > 0 ? (cat.spent / cat.limit) : 0;
    
    if (filterType === 'warning') {
      return matchesSearch && progress >= 0.8 && progress < 1;
    }
    if (filterType === 'exceeded') {
      return matchesSearch && progress >= 1;
    }
    return matchesSearch;
  });

  const handleStartEdit = (cat: Category) => {
    setEditingId(cat.id);
    setEditingLimit(cat.limit.toString());
  };

  const handleSaveEdit = (id: string) => {
    const limitNum = parseFloat(editingLimit);
    if (!isNaN(limitNum) && limitNum >= 0) {
      onUpdateCategoryLimit(id, limitNum);
    }
    setEditingId(null);
  };

  // Family specific transactions
  const familyTransactions = state.transactions.filter(t => t.area === 'familia');

  // Quick calculations
  const totalLimit = state.categories.reduce((sum, cat) => sum + cat.limit, 0);
  const totalSpent = state.categories.reduce((sum, cat) => sum + cat.spent, 0);
  const totalRemaining = totalLimit - totalSpent;
  const totalProgress = totalLimit > 0 ? (totalSpent / totalLimit) * 100 : 0;

  return (
    <div className="space-y-6" id="family-finances-root">
      {/* Overview Card */}
      <div className="p-4 bg-white rounded-2xl shadow-xs border border-gray-100 premium-card space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider font-display">Limites da Família</h3>
            <p className="text-xs text-gray-500">Controle de limites mensais por categoria</p>
          </div>
          <button
            onClick={() => onOpenQuickEntry('Supermercado')}
            className="flex items-center gap-1 px-2.5 py-1.5 bg-brand-green hover:bg-brand-green-hover text-white rounded-lg text-xs font-semibold transition-all"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Adicionar Gasto</span>
          </button>
        </div>

        {/* Global Progress Bar */}
        <div className="space-y-1.5">
          <div className="flex justify-between text-xs text-gray-600">
            <span>Gasto Total Estimado vs Limites</span>
            <span className="font-bold">
              R$ {totalSpent.toLocaleString('pt-BR')} / R$ {totalLimit.toLocaleString('pt-BR')} ({totalProgress.toFixed(0)}%)
            </span>
          </div>
          <div className="w-full bg-gray-100 h-2.5 rounded-full overflow-hidden">
            <div 
              className={`h-full rounded-full transition-all ${
                totalProgress >= 100 ? 'bg-brand-red' : totalProgress >= 80 ? 'bg-amber-500' : 'bg-brand-green'
              }`}
              style={{ width: `${Math.min(100, totalProgress)}%` }}
            />
          </div>
          <div className="flex justify-between text-[10px] text-gray-400">
            <span>Restam R$ {totalRemaining.toLocaleString('pt-BR')} para gastar</span>
            {totalProgress >= 80 && (
              <span className="flex items-center gap-1 text-amber-500 font-semibold">
                <AlertTriangle className="w-3 h-3" /> Atenção aos limites!
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Filters bar */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between" id="family-filters">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
          <input
            type="text"
            placeholder="Pesquisar categoria..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-white border border-gray-200 rounded-xl text-xs focus:outline-hidden focus:border-brand-green focus:ring-1 focus:ring-brand-green"
          />
        </div>
        <div className="flex gap-1.5">
          <button
            onClick={() => setFilterType('all')}
            className={`px-3 py-1.5 rounded-lg text-[10px] font-semibold transition-all ${
              filterType === 'all' 
                ? 'bg-gray-800 text-white' 
                : 'bg-white text-gray-600 border border-gray-100'
            }`}
          >
            Todas
          </button>
          <button
            onClick={() => setFilterType('warning')}
            className={`px-3 py-1.5 rounded-lg text-[10px] font-semibold transition-all ${
              filterType === 'warning' 
                ? 'bg-amber-100 text-amber-800 border border-amber-200' 
                : 'bg-white text-gray-600 border border-gray-100'
            }`}
          >
            Alerta (≥80%)
          </button>
          <button
            onClick={() => setFilterType('exceeded')}
            className={`px-3 py-1.5 rounded-lg text-[10px] font-semibold transition-all ${
              filterType === 'exceeded' 
                ? 'bg-red-100 text-red-800 border border-red-200' 
                : 'bg-white text-gray-600 border border-gray-100'
            }`}
          >
            Estouradas (≥100%)
          </button>
        </div>
      </div>

      {/* Grid of Categories */}
      <div className="grid grid-cols-1 xs:grid-cols-2 gap-3" id="categories-grid">
        {filteredCategories.map(cat => {
          const progress = cat.limit > 0 ? (cat.spent / cat.limit) : 0;
          const progressPct = progress * 100;
          const remaining = cat.limit - cat.spent;
          const isEditing = editingId === cat.id;

          return (
            <div 
              key={cat.id} 
              className={`p-3.5 bg-white rounded-xl border transition-all ${
                progress >= 1 
                  ? 'border-red-200 bg-red-50/5' 
                  : progress >= 0.8 
                    ? 'border-amber-200 bg-amber-50/5' 
                    : 'border-gray-100'
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-2.5">
                  <div className={`p-2 rounded-xl shrink-0 ${
                    progress >= 1 
                      ? 'bg-red-100 text-brand-red' 
                      : progress >= 0.8 
                        ? 'bg-amber-100 text-amber-500' 
                        : 'bg-emerald-50 text-brand-green'
                  }`}>
                    {getCategoryIcon(cat.iconName)}
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-gray-900 leading-tight">{cat.name}</h4>
                    <span className="text-[10px] text-gray-400">
                      Restam R$ {remaining.toLocaleString('pt-BR')}
                    </span>
                  </div>
                </div>

                {isEditing ? (
                  <div className="flex items-center gap-1 bg-gray-50 p-1 rounded-lg">
                    <span className="text-[10px] text-gray-400 font-bold px-0.5">R$</span>
                    <input
                      type="number"
                      value={editingLimit}
                      onChange={(e) => setEditingLimit(e.target.value)}
                      className="w-16 bg-white border border-gray-200 rounded-md text-[10px] font-bold p-1 focus:outline-hidden"
                      autoFocus
                    />
                    <button 
                      onClick={() => handleSaveEdit(cat.id)}
                      className="p-1 bg-brand-green text-white rounded-md hover:bg-brand-green-hover"
                    >
                      <Check className="w-3 h-3" />
                    </button>
                    <button 
                      onClick={() => setEditingId(null)}
                      className="p-1 bg-gray-200 text-gray-600 rounded-md hover:bg-gray-300"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                ) : (
                  <button 
                    onClick={() => handleStartEdit(cat)}
                    className="p-1.5 text-gray-400 hover:text-gray-900 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <Edit2 className="w-3 h-3" />
                  </button>
                )}
              </div>

              {/* Progress bar and values */}
              <div className="mt-3.5 space-y-1">
                <div className="flex justify-between text-[10px] text-gray-500 font-medium">
                  <span>Gasto: R$ {cat.spent.toLocaleString('pt-BR')}</span>
                  <span>Meta: R$ {cat.limit.toLocaleString('pt-BR')}</span>
                </div>
                <div className="w-full bg-gray-100 h-1.5 rounded-full overflow-hidden">
                  <div 
                    className={`h-full rounded-full transition-all duration-300 ${
                      progress >= 1 ? 'bg-brand-red' : progress >= 0.8 ? 'bg-amber-500' : 'bg-brand-green'
                    }`}
                    style={{ width: `${Math.min(100, progressPct)}%` }}
                  />
                </div>
                
                {/* Micro Alert Indicator */}
                {progress >= 1 ? (
                  <div className="flex items-center gap-1 text-[9px] text-brand-red font-bold pt-0.5 animate-pulse">
                    <ShieldAlert className="w-3 h-3 shrink-0" />
                    <span>Limite Estourado! (+R$ {Math.abs(remaining).toLocaleString('pt-BR')})</span>
                  </div>
                ) : progress >= 0.8 ? (
                  <div className="flex items-center gap-1 text-[9px] text-amber-500 font-bold pt-0.5">
                    <AlertTriangle className="w-3 h-3 shrink-0" />
                    <span>80% do Limite Atingido</span>
                  </div>
                ) : null}
              </div>
            </div>
          );
        })}
      </div>

      {/* Family Transactions List */}
      <div className="bg-white rounded-2xl border border-gray-100 p-4 space-y-3" id="family-transactions-card">
        <div className="flex items-center justify-between border-b border-gray-50 pb-2">
          <h4 className="text-xs font-bold text-gray-800 uppercase tracking-wider font-display">Histórico de Gastos da Família</h4>
          <span className="text-[10px] text-gray-400">{familyTransactions.length} lançamentos</span>
        </div>

        {familyTransactions.length === 0 ? (
          <p className="text-xs text-gray-400 text-center py-4">Nenhum lançamento familiar cadastrado.</p>
        ) : (
          <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
            {familyTransactions.map(trans => (
              <div key={trans.id} className="flex items-center justify-between p-2.5 bg-gray-50/60 rounded-xl text-xs hover:bg-gray-50 transition-colors">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className={`p-1.5 rounded-lg shrink-0 ${
                    trans.type === 'receita' ? 'bg-emerald-50 text-brand-green' : 'bg-red-50/50 text-brand-red'
                  }`}>
                    {trans.type === 'receita' ? <ArrowUpRight className="w-3.5 h-3.5" /> : <ArrowDownLeft className="w-3.5 h-3.5" />}
                  </div>
                  <div className="min-w-0">
                    <p className="font-semibold text-gray-900 truncate">{trans.category}</p>
                    <div className="flex items-center gap-1 text-[10px] text-gray-400 mt-0.5">
                      <span>{new Date(trans.date).toLocaleDateString('pt-BR')}</span>
                      <span>•</span>
                      <span className="truncate">{trans.paymentMethod}</span>
                    </div>
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <p className={`font-bold ${trans.type === 'receita' ? 'text-brand-green' : 'text-gray-900'}`}>
                    {trans.type === 'receita' ? '+' : '-'} R$ {trans.amount.toLocaleString('pt-BR')}
                  </p>
                  {trans.observation && (
                    <p className="text-[9px] text-gray-400 mt-0.5 italic truncate max-w-28">{trans.observation}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
