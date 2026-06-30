import React, { useState, useEffect } from 'react';
import { 
  Home, 
  Users, 
  Briefcase, 
  CreditCard, 
  Target, 
  TrendingUp, 
  BarChart3, 
  Settings2, 
  Plus, 
  Smartphone, 
  Maximize2, 
  Minimize2, 
  Wifi, 
  Battery, 
  Clock, 
  ShieldCheck, 
  Grid,
  Menu,
  ChevronRight,
  Sparkles,
  Lock,
  ArrowUpRight
} from 'lucide-react';

import { 
  AppState, 
  Category, 
  CreditCard as CreditCardType, 
  BusinessFinances, 
  Goal, 
  Asset, 
  Transaction,
  DEFAULT_CATEGORIES,
  DEFAULT_CREDIT_CARD,
  DEFAULT_BUSINESS,
  DEFAULT_GOALS,
  DEFAULT_ASSETS,
  DEFAULT_TRANSACTIONS
} from './types';

// Import our modular view components
import DashboardView from './components/DashboardView';
import FamilyFinancesView from './components/FamilyFinancesView';
import BusinessView from './components/BusinessView';
import CreditCardView from './components/CreditCardView';
import GoalsView from './components/GoalsView';
import NetWorthView from './components/NetWorthView';
import ReportsView from './components/ReportsView';
import SettingsView from './components/SettingsView';
import QuickEntryModal from './components/QuickEntryModal';

export default function App() {
  // Load initial states from localStorage or use pre-seeded defaults
  const [state, setState] = useState<AppState>(() => {
    const cached = localStorage.getItem('PROJETO_LEGADO_STATE');
    if (cached) {
      try {
        return JSON.parse(cached);
      } catch (e) {
        console.error("Failed to parse cached finance state, loading defaults", e);
      }
    }
    return {
      variableIncome: 6500, // Variable monthly freelance extra
      rentPassiveIncome: 1300, // Apartment rent passive income
      ipvaActive: true,
      ipvaValue: 450,
      seguroActive: true,
      seguroValue: 350,
      categories: DEFAULT_CATEGORIES,
      creditCard: DEFAULT_CREDIT_CARD,
      business: DEFAULT_BUSINESS,
      goals: DEFAULT_GOALS,
      assets: DEFAULT_ASSETS,
      transactions: DEFAULT_TRANSACTIONS
    };
  });

  // Active navigation tab
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  
  // Mobile Simulator state or Full Width state
  const [isSimulatorMode, setIsSimulatorMode] = useState<boolean>(true);

  // Quick transaction entry modal open state
  const [isQuickEntryOpen, setIsQuickEntryOpen] = useState<boolean>(false);
  const [modalDefaultCategory, setModalDefaultCategory] = useState<string | undefined>(undefined);
  const [modalDefaultArea, setModalDefaultArea] = useState<string | undefined>(undefined);

  // State of "More Tabs" overlay dropdown
  const [isMoreMenuOpen, setIsMoreMenuOpen] = useState<boolean>(false);

  // Auto-save to localStorage whenever state updates
  useEffect(() => {
    localStorage.setItem('PROJETO_LEGADO_STATE', JSON.stringify(state));
  }, [state]);

  // Handlers for modifying finances
  const handleUpdateCategoryLimit = (categoryId: string, newLimit: number) => {
    setState(prev => {
      const updatedCategories = prev.categories.map(cat => {
        if (cat.id === categoryId) {
          return { ...cat, limit: newLimit };
        }
        return cat;
      });
      return { ...prev, categories: updatedCategories };
    });
  };

  const handleUpdateGoal = (goalId: string, updatedGoalFields: Partial<Goal>) => {
    setState(prev => {
      const updatedGoals = prev.goals.map(goal => {
        if (goal.id === goalId) {
          return { ...goal, ...updatedGoalFields };
        }
        return goal;
      });
      
      // Update associated assets if it's the emergency reserve asset
      let updatedAssets = prev.assets;
      if (updatedGoalFields.savedValue !== undefined) {
        const goal = prev.goals.find(g => g.id === goalId);
        if (goal && goal.name.toLowerCase().includes('emergência')) {
          updatedAssets = prev.assets.map(asset => {
            if (asset.name.toLowerCase().includes('reserva')) {
              return { ...asset, value: updatedGoalFields.savedValue! };
            }
            return asset;
          });
        }
      }

      return { ...prev, goals: updatedGoals, assets: updatedAssets };
    });
  };

  const handleAddGoal = (newGoalData: Omit<Goal, 'id'>) => {
    setState(prev => {
      const newGoal: Goal = {
        ...newGoalData,
        id: 'goal_' + Date.now()
      };
      return { ...prev, goals: [...prev.goals, newGoal] };
    });
  };

  const handleDeleteGoal = (goalId: string) => {
    setState(prev => ({
      ...prev,
      goals: prev.goals.filter(g => g.id !== goalId)
    }));
  };

  const handleUpdateAsset = (assetId: string, updatedAssetFields: Partial<Asset>) => {
    setState(prev => {
      const updatedAssets = prev.assets.map(asset => {
        if (asset.id === assetId) {
          return { ...asset, ...updatedAssetFields };
        }
        return asset;
      });

      // Update associated goals if it's the emergency reserve
      let updatedGoals = prev.goals;
      if (updatedAssetFields.value !== undefined) {
        const asset = prev.assets.find(a => a.id === assetId);
        if (asset && asset.name.toLowerCase().includes('reserva')) {
          updatedGoals = prev.goals.map(goal => {
            if (goal.name.toLowerCase().includes('emergência')) {
              return { ...goal, savedValue: updatedAssetFields.value! };
            }
            return goal;
          });
        }
      }

      return { ...prev, assets: updatedAssets, goals: updatedGoals };
    });
  };

  const handleAddAsset = (newAssetData: Omit<Asset, 'id'>) => {
    setState(prev => {
      const newAsset: Asset = {
        ...newAssetData,
        id: 'asset_' + Date.now()
      };
      return { ...prev, assets: [...prev.assets, newAsset] };
    });
  };

  const handleDeleteAsset = (assetId: string) => {
    setState(prev => ({
      ...prev,
      assets: prev.assets.filter(a => a.id !== assetId)
    }));
  };

  const handleUpdateBusiness = (updatedBizFields: Partial<BusinessFinances>) => {
    setState(prev => ({
      ...prev,
      business: { ...prev.business, ...updatedBizFields }
    }));
  };

  const handleUpdateCard = (updatedCardFields: Partial<CreditCardType>) => {
    setState(prev => ({
      ...prev,
      creditCard: { ...prev.creditCard, ...updatedCardFields }
    }));
  };

  const handleUpdateGlobalIncome = (variableIncome: number, rentIncome: number) => {
    setState(prev => {
      // Find passive income asset for aluguel received and update its value too
      const updatedAssets = prev.assets.map(asset => {
        if (asset.name.toLowerCase().includes('alugado')) {
          return { ...asset, passiveIncome: rentIncome };
        }
        return asset;
      });
      return {
        ...prev,
        variableIncome,
        rentPassiveIncome: rentIncome,
        assets: updatedAssets
      };
    });
  };

  const handleUpdateIPVASeguro = (ipvaActive: boolean, seguroActive: boolean) => {
    setState(prev => {
      // Reactive adjustment: When IPVA or Seguro ends, subtract from spent under family categories to free up money!
      const updatedCategories = prev.categories.map(cat => {
        if (cat.name === 'IPVA' && !ipvaActive) {
          return { ...cat, spent: 0, limit: 0 };
        }
        if (cat.name === 'Seguro' && !seguroActive) {
          return { ...cat, spent: 0, limit: 0 };
        }
        // Restore defaults if re-enabled
        if (cat.name === 'IPVA' && ipvaActive && cat.limit === 0) {
          return { ...cat, limit: 450, spent: 450 };
        }
        if (cat.name === 'Seguro' && seguroActive && cat.limit === 0) {
          return { ...cat, limit: 350, spent: 350 };
        }
        return cat;
      });

      return {
        ...prev,
        ipvaActive,
        seguroActive,
        categories: updatedCategories
      };
    });
  };

  // Process manual quick entry transactions + trigger reactive side effects
  const handleAddTransaction = (newTxData: Omit<Transaction, 'id'>) => {
    const newTx: Transaction = {
      ...newTxData,
      id: 'tx_' + Date.now()
    };

    setState(prev => {
      // 1. Add transaction to history
      const nextTransactions = [newTx, ...prev.transactions];
      
      // clone arrays to prevent mutability bugs
      let nextCategories = prev.categories.map(c => ({ ...c }));
      let nextCreditCard = { ...prev.creditCard, splits: { ...prev.creditCard.splits } };
      let nextBusiness = { ...prev.business };
      let nextGoals = prev.goals.map(g => ({ ...g }));
      let nextAssets = prev.assets.map(a => ({ ...a }));

      if (newTx.type === 'despesa') {
        // A. Family area expense
        if (newTx.area === 'familia') {
          nextCategories = nextCategories.map(cat => {
            if (cat.name === newTx.category) {
              return { ...cat, spent: cat.spent + newTx.amount };
            }
            return cat;
          });
        }

        // B. Credit card is used (split allocation is required)
        if (newTx.paymentMethod === 'Cartão de Crédito' || newTx.area === 'cartao') {
          if (newTx.area === 'familia') {
            nextCreditCard.splits.familia += newTx.amount;
          } else if (newTx.area === 'empresa') {
            nextCreditCard.splits.empresa += newTx.amount;
          } else if (newTx.area === 'meta') {
            nextCreditCard.splits.metas += newTx.amount;
          } else {
            nextCreditCard.splits.outros += newTx.amount;
          }
        }

        // C. Goal deposits (Contributions)
        if (newTx.area === 'meta') {
          nextGoals = nextGoals.map(goal => {
            if (goal.name === newTx.category) {
              const updatedVal = goal.savedValue + newTx.amount;
              return { ...goal, savedValue: updatedVal };
            }
            return goal;
          });
          // sync with asset if emergency reserve
          if (newTx.category.toLowerCase().includes('emergência')) {
            nextAssets = nextAssets.map(asset => {
              if (asset.name.toLowerCase().includes('reserva')) {
                return { ...asset, value: asset.value + newTx.amount };
              }
              return asset;
            });
          }
        }
      } else {
        // D. Revenue entries
        if (newTx.area === 'empresa') {
          nextBusiness.currentRevenue += newTx.amount;
        } else if (newTx.area === 'patrimonio') {
          // If passive income, update total asset value (like a cash investment account)
          nextAssets = nextAssets.map(asset => {
            if (asset.name.toLowerCase().includes('outros')) {
              return { ...asset, value: asset.value + newTx.amount };
            }
            return asset;
          });
        }
      }

      return {
        ...prev,
        transactions: nextTransactions,
        categories: nextCategories,
        creditCard: nextCreditCard,
        business: nextBusiness,
        goals: nextGoals,
        assets: nextAssets
      };
    });
  };

  const handleResetData = () => {
    localStorage.removeItem('PROJETO_LEGADO_STATE');
    setState({
      variableIncome: 6500,
      rentPassiveIncome: 1300,
      ipvaActive: true,
      ipvaValue: 450,
      seguroActive: true,
      seguroValue: 350,
      categories: DEFAULT_CATEGORIES,
      creditCard: DEFAULT_CREDIT_CARD,
      business: DEFAULT_BUSINESS,
      goals: DEFAULT_GOALS,
      assets: DEFAULT_ASSETS,
      transactions: DEFAULT_TRANSACTIONS
    });
  };

  // Helper navigation function to handle regular tabs vs the dynamic overflow "more" menu
  const handleTabNavigation = (tabKey: string) => {
    setActiveTab(tabKey);
    setIsMoreMenuOpen(false);
  };

  // Open transaction modal pre-filled
  const triggerQuickEntryWithDefaults = (defaultCat?: string, defaultArea?: string) => {
    setModalDefaultCategory(defaultCat);
    setModalDefaultArea(defaultArea);
    setIsQuickEntryOpen(true);
  };

  // Render current tab contents
  const renderTabContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <DashboardView 
            state={state} 
            onNavigate={handleTabNavigation} 
            onOpenQuickEntry={() => triggerQuickEntryWithDefaults()} 
          />
        );
      case 'familia':
        return (
          <FamilyFinancesView 
            state={state} 
            onUpdateCategoryLimit={handleUpdateCategoryLimit}
            onOpenQuickEntry={(cat) => triggerQuickEntryWithDefaults(cat, 'familia')}
          />
        );
      case 'empresa':
        return (
          <BusinessView 
            state={state} 
            onUpdateBusiness={handleUpdateBusiness}
            onOpenQuickEntry={(cat) => triggerQuickEntryWithDefaults(cat, 'D&V Comunicação')}
          />
        );
      case 'cartao':
        return (
          <CreditCardView 
            state={state} 
            onUpdateCard={handleUpdateCard}
            onOpenQuickEntry={(area) => triggerQuickEntryWithDefaults(undefined, area)}
          />
        );
      case 'metas':
        return (
          <GoalsView 
            state={state} 
            onUpdateGoal={handleUpdateGoal}
            onAddGoal={handleAddGoal}
            onDeleteGoal={handleDeleteGoal}
          />
        );
      case 'patrimonio':
        return (
          <NetWorthView 
            state={state} 
            onUpdateAsset={handleUpdateAsset}
            onAddAsset={handleAddAsset}
            onDeleteAsset={handleDeleteAsset}
          />
        );
      case 'relatorios':
        return (
          <ReportsView state={state} />
        );
      case 'configuracoes':
        return (
          <SettingsView 
            state={state} 
            onUpdateGlobalIncome={handleUpdateGlobalIncome}
            onUpdateIPVASeguro={handleUpdateIPVASeguro}
            onUpdateCardSettings={handleUpdateCardSettings}
            onResetData={handleResetData}
          />
        );
      default:
        return <DashboardView state={state} onNavigate={handleTabNavigation} onOpenQuickEntry={() => triggerQuickEntryWithDefaults()} />;
    }
  };

  const handleUpdateCardSettings = (realLimit: number, recommendedLimit: number, closingDay: number, dueDay: number) => {
    setState(prev => ({
      ...prev,
      creditCard: {
        ...prev.creditCard,
        realLimit,
        recommendedLimit,
        closingDay,
        dueDay
      }
    }));
  };

  // Header and title info based on active tab
  const getTabTitle = () => {
    switch (activeTab) {
      case 'dashboard': return 'Início';
      case 'familia': return 'Finanças Família';
      case 'empresa': return 'D&V Comunicação';
      case 'cartao': return 'Cartão Nubank';
      case 'metas': return 'Metas & Sonhos';
      case 'patrimonio': return 'Patrimônio';
      case 'relatorios': return 'Relatórios';
      case 'configuracoes': return 'Configurações';
      default: return 'Projeto Legado';
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col lg:flex-row" id="app-container">
      
      {/* LEFT PANEL: Project Info & Quick Desktop Controller Widget (Shows only on wide screens) */}
      <div className="hidden lg:flex lg:w-80 bg-slate-900 text-white p-6 flex-col justify-between shrink-0" id="desktop-sidebar">
        <div className="space-y-6">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-emerald-500 rounded-xl text-white">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-lg font-bold font-display leading-tight">Projeto Legado</h1>
              <p className="text-[10px] text-emerald-400 font-semibold tracking-wider uppercase">Finanças Familiar e PME</p>
            </div>
          </div>

          <div className="p-4 bg-slate-800 rounded-xl border border-slate-700 space-y-3.5">
            <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-emerald-400" />
              Guia Rápido de Testes
            </h4>
            <p className="text-[11px] text-slate-400 leading-normal">
              Este simulador mobile permite testar o comportamento completo do app. Altere valores nos painéis ou adicione novos lançamentos para simular o Orçamento Inteligente.
            </p>
            <div className="space-y-2 pt-1 border-t border-slate-700 text-[10px] text-slate-400">
              <div className="flex justify-between">
                <span>Renda Familiar Total:</span>
                <strong className="text-slate-100">R$ {(state.variableIncome + state.rentPassiveIncome + state.business.proLabore).toLocaleString('pt-BR')}</strong>
              </div>
              <div className="flex justify-between">
                <span>Faturamento Empresa:</span>
                <strong className="text-slate-100">R$ {state.business.currentRevenue.toLocaleString('pt-BR')}</strong>
              </div>
              <div className="flex justify-between">
                <span>Fatura Nubank:</span>
                <strong className="text-slate-100">R$ {(Object.values(state.creditCard.splits) as number[]).reduce((a, b) => a + b, 0).toLocaleString('pt-BR')}</strong>
              </div>
            </div>
          </div>

          {/* Preset Buttons for Quick Scenario Testing */}
          <div className="space-y-2">
            <h5 className="text-[10px] uppercase font-bold text-slate-400 tracking-widest">Cenários Rápidos</h5>
            <button
              onClick={() => {
                // Scenario: Pay IPVA & Seguro completely
                handleUpdateIPVASeguro(false, false);
                alert("Cenário Simulado: IPVA e Seguro quitados! O valor de R$ 800 foi liberado para investimento em metas.");
              }}
              className="w-full text-left p-2.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg text-xs font-medium text-slate-200 transition-colors flex items-center justify-between"
            >
              <span>Quitar IPVA & Seguro</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-emerald-400" />
            </button>

            <button
              onClick={() => {
                // Scenario: Big sales billing
                handleAddTransaction({
                  date: new Date().toISOString().split('T')[0],
                  amount: 12000,
                  category: 'Faturamento',
                  type: 'receita',
                  area: 'empresa',
                  paymentMethod: 'PIX',
                  observation: 'Novo cliente fixo anual'
                });
                alert("Cenário Simulado: D&V Comunicação fechou contrato de R$ 12.000! Faturamento e margem aumentaram.");
              }}
              className="w-full text-left p-2.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg text-xs font-medium text-slate-200 transition-colors flex items-center justify-between"
            >
              <span>Fechar Contrato D&V (+12k)</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-emerald-400" />
            </button>
          </div>
        </div>

        <div className="space-y-4 pt-4 border-t border-slate-800">
          <div className="flex items-center gap-1.5 text-xs text-slate-500">
            <Smartphone className="w-4 h-4" />
            <span>Visualização do Layout</span>
          </div>
          <button
            onClick={() => setIsSimulatorMode(!isSimulatorMode)}
            className="w-full py-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5"
          >
            {isSimulatorMode ? <Maximize2 className="w-4 h-4" /> : <Minimize2 className="w-4 h-4" />}
            <span>{isSimulatorMode ? 'Expandir Tela Cheia' : 'Simulador Celular'}</span>
          </button>
          <p className="text-[10px] text-slate-500 text-center leading-relaxed">
            Projeto Legado © 2026<br />Controle Familiar & Empresarial
          </p>
        </div>
      </div>

      {/* CENTER STAGE: Smartphone Frame / Interactive App Wrapper */}
      <div className="flex-1 flex items-center justify-center p-0 sm:p-4 lg:p-6 overflow-y-auto" id="simulator-container">
        
        <div 
          className={`w-full bg-white transition-all duration-300 ${
            isSimulatorMode 
              ? 'max-w-[400px] h-[820px] rounded-[44px] border-[10px] border-slate-900 shadow-2xl flex flex-col relative overflow-hidden ring-1 ring-black/5' 
              : 'max-w-4xl min-h-[85vh] rounded-2xl shadow-lg flex flex-col overflow-hidden border border-gray-100'
          }`}
          id="mock-device"
        >
          {/* Simulated iOS Style Status Bar (Only in simulator mode) */}
          {isSimulatorMode && (
            <div className="h-10 bg-gray-50 flex items-center justify-between px-6 text-[10px] font-extrabold text-gray-800 tracking-tight shrink-0 select-none">
              <div className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-gray-600" />
                <span>10:00</span>
              </div>
              {/* Dynamic Island style visual centered pill */}
              <div className="absolute top-2 left-1/2 -translate-x-1/2 w-24 h-5 bg-black rounded-full pointer-events-none flex items-center justify-center">
                <div className="w-2.5 h-2.5 bg-gray-900 rounded-full ml-auto mr-1.5"></div>
              </div>
              <div className="flex items-center gap-1">
                <Wifi className="w-3.5 h-3.5 text-gray-600" />
                <Battery className="w-4 h-4 text-gray-600" />
              </div>
            </div>
          )}

          {/* Top Main Navigation Header inside mobile */}
          <div className="h-14 bg-white border-b border-gray-50 flex items-center justify-between px-4 shrink-0 shadow-2xs">
            <h1 className="font-bold text-sm tracking-tight text-gray-900 font-display flex items-center gap-1.5">
              <div className="w-2.5 h-2.5 bg-brand-green rounded-full"></div>
              {getTabTitle()}
            </h1>
            
            <div className="flex items-center gap-1">
              {/* Reset shortcut */}
              <button 
                onClick={() => handleTabNavigation('configuracoes')}
                className="p-2 text-gray-400 hover:text-gray-900 rounded-lg hover:bg-gray-50 transition-colors"
                title="Configurações"
              >
                <Settings2 className="w-4.5 h-4.5" />
              </button>
            </div>
          </div>

          {/* Scrollable View Panel */}
          <div className="flex-1 overflow-y-auto p-4 bg-gray-50/50 pb-20">
            {renderTabContent()}
          </div>

          {/* Bottom Custom Tab Bar (With More tab menu for compact mobile space) */}
          <div className="absolute bottom-0 inset-x-0 h-16 bg-white border-t border-gray-100 flex items-center justify-around px-2 z-40 shadow-lg">
            
            <button
              onClick={() => handleTabNavigation('dashboard')}
              className={`flex flex-col items-center gap-1 transition-colors ${
                activeTab === 'dashboard' ? 'text-brand-green' : 'text-gray-400 hover:text-gray-900'
              }`}
            >
              <Home className="w-4.5 h-4.5" />
              <span className="text-[9px] font-bold">Início</span>
            </button>

            <button
              onClick={() => handleTabNavigation('familia')}
              className={`flex flex-col items-center gap-1 transition-colors ${
                activeTab === 'familia' ? 'text-brand-green' : 'text-gray-400 hover:text-gray-900'
              }`}
            >
              <Users className="w-4.5 h-4.5" />
              <span className="text-[9px] font-bold">Família</span>
            </button>

            <button
              onClick={() => handleTabNavigation('empresa')}
              className={`flex flex-col items-center gap-1 transition-colors ${
                activeTab === 'empresa' ? 'text-brand-green' : 'text-gray-400 hover:text-gray-900'
              }`}
            >
              <Briefcase className="w-4.5 h-4.5" />
              <span className="text-[9px] font-bold">Empresa</span>
            </button>

            <button
              onClick={() => handleTabNavigation('cartao')}
              className={`flex flex-col items-center gap-1 transition-colors ${
                activeTab === 'cartao' ? 'text-brand-green' : 'text-gray-400 hover:text-gray-900'
              }`}
            >
              <CreditCard className="w-4.5 h-4.5" />
              <span className="text-[9px] font-bold">Cartão</span>
            </button>

            {/* Overflow Menu Selector for secondary tabs */}
            <div className="relative">
              <button
                onClick={() => setIsMoreMenuOpen(!isMoreMenuOpen)}
                className={`flex flex-col items-center gap-1 transition-colors ${
                  ['metas', 'patrimonio', 'relatorios', 'configuracoes'].includes(activeTab)
                    ? 'text-brand-green' 
                    : 'text-gray-400 hover:text-gray-900'
                }`}
              >
                <Grid className="w-4.5 h-4.5" />
                <span className="text-[9px] font-bold">Mais</span>
              </button>

              {/* Overflow Menus Options Drawer Popover */}
              {isMoreMenuOpen && (
                <div className="absolute bottom-16 right-0 w-36 bg-white border border-gray-100 rounded-xl shadow-xl p-1.5 flex flex-col gap-1 z-50 animate-fadeIn">
                  <button
                    onClick={() => handleTabNavigation('metas')}
                    className={`flex items-center gap-2 px-2.5 py-1.5 text-[11px] font-bold rounded-lg text-left transition-colors ${
                      activeTab === 'metas' ? 'bg-emerald-50 text-brand-green' : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    <Target className="w-3.5 h-3.5 shrink-0" />
                    <span>Metas</span>
                  </button>
                  <button
                    onClick={() => handleTabNavigation('patrimonio')}
                    className={`flex items-center gap-2 px-2.5 py-1.5 text-[11px] font-bold rounded-lg text-left transition-colors ${
                      activeTab === 'patrimonio' ? 'bg-emerald-50 text-brand-green' : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    <TrendingUp className="w-3.5 h-3.5 shrink-0" />
                    <span>Patrimônio</span>
                  </button>
                  <button
                    onClick={() => handleTabNavigation('relatorios')}
                    className={`flex items-center gap-2 px-2.5 py-1.5 text-[11px] font-bold rounded-lg text-left transition-colors ${
                      activeTab === 'relatorios' ? 'bg-emerald-50 text-brand-green' : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    <BarChart3 className="w-3.5 h-3.5 shrink-0" />
                    <span>Relatórios</span>
                  </button>
                  <button
                    onClick={() => handleTabNavigation('configuracoes')}
                    className={`flex items-center gap-2 px-2.5 py-1.5 text-[11px] font-bold rounded-lg text-left transition-colors ${
                      activeTab === 'configuracoes' ? 'bg-emerald-50 text-brand-green' : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    <Settings2 className="w-3.5 h-3.5 shrink-0" />
                    <span>Ajustes</span>
                  </button>
                </div>
              )}
            </div>

          </div>

        </div>

      </div>

      {/* QUICK ENTRY FLOATING OVERLAY DIALOG MODAL */}
      <QuickEntryModal 
        isOpen={isQuickEntryOpen}
        onClose={() => setIsQuickEntryOpen(false)}
        state={state}
        defaultCategory={modalDefaultCategory}
        defaultArea={modalDefaultArea}
        onAddTransaction={handleAddTransaction}
      />

    </div>
  );
}
