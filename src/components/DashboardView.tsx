import React from 'react';
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  AlertTriangle, 
  CheckCircle2, 
  ArrowUpRight, 
  ArrowDownLeft, 
  PiggyBank, 
  Percent, 
  Sparkles,
  ChevronRight,
  ShieldAlert,
  Lock,
  Plus
} from 'lucide-react';
import { AppState, Category, Goal } from '../types';

interface DashboardViewProps {
  state: AppState;
  onNavigate: (tab: string) => void;
  onOpenQuickEntry: () => void;
}

export default function DashboardView({ state, onNavigate, onOpenQuickEntry }: DashboardViewProps) {
  // Calculations
  const totalFamilyIncome = state.variableIncome + state.rentPassiveIncome + state.business.proLabore;
  
  // Total expenses of the family (sum of category spent)
  const totalFamilyExpenses = state.categories.reduce((acc, cat) => acc + cat.spent, 0);
  
  // Credit card current total
  const cardCurrentTotal = Object.values(state.creditCard.splits).reduce((acc, val) => acc + val, 0);

  // Profit/Surplus
  const surplus = totalFamilyIncome - totalFamilyExpenses;

  // Patrimônio Total
  const totalNetWorth = state.assets.reduce((acc, asset) => acc + asset.value, 0);

  // Goals savings
  const totalGoalsSaved = state.goals.reduce((acc, goal) => acc + goal.savedValue, 0);
  const totalGoalsTarget = state.goals.reduce((acc, goal) => acc + goal.targetValue, 0);
  const overallGoalsProgress = totalGoalsTarget > 0 ? (totalGoalsSaved / totalGoalsTarget) * 100 : 0;

  // IPVA and Seguro status
  const ipvaStatus = state.ipvaActive ? "Ativo (R$ 450/mês)" : "Quitado (Liberado para Metas!)";
  const seguroStatus = state.seguroActive ? "Ativo (R$ 350/mês)" : "Quitado (Liberado para Metas!)";

  // Orçamento Inteligente (Smart Budget)
  // Rule: Available = total income - goals savings target (suggested monthly for all active goals) - fixed committed items (e.g., Luz, Água, Internet, Plano de saúde, etc.)
  const totalSuggestedGoalsMonthly = state.goals.reduce((acc, goal) => acc + goal.suggestedMonthly, 0);
  // Let's assume some expenses are "fixed commitments": Luz, Água, Internet, Plano de saúde, Seguro, IPVA, Plano odontológico, Academia
  const fixedCategories = ['Luz', 'Água', 'Internet', 'Plano de saúde', 'Seguro', 'IPVA', 'Plano odontológico', 'Academia'];
  const totalFixedCommitted = state.categories
    .filter(cat => fixedCategories.includes(cat.name))
    .reduce((acc, cat) => acc + cat.limit, 0);

  // Remaining budget to spend safely = Income - Goals Monthly Savings - Fixed limits
  const safeSpendingLimit = Math.max(0, totalFamilyIncome - totalSuggestedGoalsMonthly - (state.ipvaActive ? 0 : 450) - (state.seguroActive ? 0 : 350));
  const totalSpentInVariableCategories = state.categories
    .filter(cat => !fixedCategories.includes(cat.name))
    .reduce((acc, cat) => acc + cat.spent, 0);
  const totalVariableLimit = state.categories
    .filter(cat => !fixedCategories.includes(cat.name))
    .reduce((acc, cat) => acc + cat.limit, 0);

  // Quanto ainda pode gastar no mês (using actual spent of variable categories)
  const remainingToSpend = Math.max(0, safeSpendingLimit - totalSpentInVariableCategories);

  // Generate alerts
  const alerts: { type: 'warning' | 'danger' | 'info'; title: string; desc: string; tabLink?: string }[] = [];

  // Category limits checks
  state.categories.forEach(cat => {
    const progress = cat.limit > 0 ? (cat.spent / cat.limit) : 0;
    if (progress >= 1) {
      alerts.push({
        type: 'danger',
        title: `Limite excedido: ${cat.name}`,
        desc: `Você gastou R$ ${cat.spent.toLocaleString('pt-BR')} de R$ ${cat.limit.toLocaleString('pt-BR')}.`,
        tabLink: 'familia'
      });
    } else if (progress >= 0.8) {
      alerts.push({
        type: 'warning',
        title: `Atenção: ${cat.name} atingiu ${(progress * 100).toFixed(0)}%`,
        desc: `Gasto atual de R$ ${cat.spent.toLocaleString('pt-BR')} se aproxima do limite de R$ ${cat.limit.toLocaleString('pt-BR')}.`,
        tabLink: 'familia'
      });
    }
  });

  // Credit card limit check
  if (cardCurrentTotal > state.creditCard.recommendedLimit) {
    alerts.push({
      type: 'warning',
      title: 'Cartão de Crédito acima do recomendado',
      desc: `Fatura atual (R$ ${cardCurrentTotal.toLocaleString('pt-BR')}) ultrapassou o limite recomendado de R$ ${state.creditCard.recommendedLimit.toLocaleString('pt-BR')}.`,
      tabLink: 'cartao'
    });
  }

  // Emergency reserve check (is it intact?)
  const emergencyReserve = state.goals.find(g => g.name.toLowerCase().includes('emergência'));
  if (emergencyReserve && emergencyReserve.savedValue < emergencyReserve.targetValue * 0.5) {
    alerts.push({
      type: 'info',
      title: 'Recomposição da Reserva',
      desc: 'Sua Reserva de Emergência está abaixo de 50% da meta. Priorize aportes para mantê-la intocável.',
      tabLink: 'metas'
    });
  }

  // IPVA and Seguro releases info
  if (!state.ipvaActive || !state.seguroActive) {
    const releasedValue = (!state.ipvaActive ? 450 : 0) + (!state.seguroActive ? 350 : 0);
    alerts.push({
      type: 'info',
      title: 'Recursos Liberados',
      desc: `R$ ${releasedValue} liberados do IPVA/Seguro redirecionados para aceleração das Metas!`,
      tabLink: 'metas'
    });
  }

  return (
    <div className="space-y-6" id="dashboard-view-root">
      {/* Welcome Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold font-display tracking-tight text-gray-900" id="welcome-title">Olá, Família!</h2>
          <p className="text-xs text-gray-500" id="welcome-subtitle">Acompanhe e planeje seu legado financeiro.</p>
        </div>
        <button
          onClick={onOpenQuickEntry}
          className="flex items-center gap-1.5 px-3.5 py-2 bg-brand-green hover:bg-brand-green-hover text-white rounded-xl text-xs font-semibold shadow-sm transition-all"
          id="btn-quick-transaction"
        >
          <Plus className="w-4 h-4" />
          <span>Lançamento</span>
        </button>
      </div>

      {/* Main Stats Cards Grid */}
      <div className="grid grid-cols-2 gap-3" id="stats-grid">
        <div className="p-4 bg-white rounded-2xl shadow-xs border border-gray-100 flex flex-col justify-between h-28 premium-card" id="card-net-worth">
          <div>
            <div className="flex items-center justify-between text-gray-400">
              <span className="text-[10px] font-medium uppercase tracking-wider">Patrimônio Total</span>
              <div className="p-1 bg-blue-50 text-brand-blue rounded-lg">
                <PiggyBank className="w-4 h-4" />
              </div>
            </div>
            <h3 className="text-base font-bold font-display text-gray-900 mt-2">
              R$ {totalNetWorth.toLocaleString('pt-BR')}
            </h3>
          </div>
          <button 
            onClick={() => onNavigate('patrimonio')}
            className="flex items-center gap-0.5 text-[10px] text-brand-blue font-semibold hover:underline mt-1"
          >
            <span>Ver detalhes</span>
            <ChevronRight className="w-3 h-3" />
          </button>
        </div>

        <div className="p-4 bg-white rounded-2xl shadow-xs border border-gray-100 flex flex-col justify-between h-28 premium-card" id="card-smart-budget">
          <div>
            <div className="flex items-center justify-between text-gray-400">
              <span className="text-[10px] font-medium uppercase tracking-wider">Limite para Gastar</span>
              <div className="p-1 bg-emerald-50 text-brand-green rounded-lg">
                <Sparkles className="w-4 h-4" />
              </div>
            </div>
            <h3 className="text-base font-bold font-display text-brand-green mt-2">
              R$ {remainingToSpend.toLocaleString('pt-BR')}
            </h3>
          </div>
          <span className="text-[9px] text-gray-400 leading-none">
            Orçamento inteligente ativo
          </span>
        </div>
      </div>

      {/* Month Flow Overview Banner */}
      <div className="p-4 bg-white rounded-2xl shadow-xs border border-gray-100 space-y-4 premium-card" id="card-month-flow">
        <div className="flex items-center justify-between">
          <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 font-display">Resumo do Mês (Pessoal/Familiar)</h4>
          <span className="px-2 py-0.5 bg-gray-100 text-[10px] font-medium rounded-full text-gray-500">Junho, 2026</span>
        </div>

        <div className="grid grid-cols-3 gap-2">
          <div className="space-y-1">
            <div className="flex items-center gap-1 text-gray-500 text-[10px]">
              <ArrowUpRight className="w-3.5 h-3.5 text-brand-green" />
              <span>Receitas</span>
            </div>
            <p className="text-sm font-bold text-gray-900">R$ {totalFamilyIncome.toLocaleString('pt-BR')}</p>
          </div>
          
          <div className="space-y-1">
            <div className="flex items-center gap-1 text-gray-500 text-[10px]">
              <ArrowDownLeft className="w-3.5 h-3.5 text-brand-red" />
              <span>Despesas</span>
            </div>
            <p className="text-sm font-bold text-gray-900">R$ {totalFamilyExpenses.toLocaleString('pt-BR')}</p>
          </div>

          <div className="space-y-1">
            <div className="flex items-center gap-1 text-gray-500 text-[10px]">
              <Percent className="w-3.5 h-3.5 text-gray-400" />
              <span>Sobra/Lucro</span>
            </div>
            <p className={`text-sm font-bold ${surplus >= 0 ? 'text-brand-green' : 'text-brand-red'}`}>
              R$ {surplus.toLocaleString('pt-BR')}
            </p>
          </div>
        </div>

        {/* Mini progress representation */}
        <div className="space-y-1 pt-1 border-t border-gray-50">
          <div className="flex justify-between text-[10px]">
            <span className="text-gray-400">Compromisso de despesa vs Receita</span>
            <span className="font-semibold text-gray-700">
              {((totalFamilyExpenses / totalFamilyIncome) * 100).toFixed(0)}%
            </span>
          </div>
          <div className="w-full bg-gray-100 h-1.5 rounded-full overflow-hidden">
            <div 
              className={`h-full rounded-full ${
                (totalFamilyExpenses / totalFamilyIncome) > 0.9 ? 'bg-brand-red' : 'bg-brand-green'
              }`}
              style={{ width: `${Math.min(100, (totalFamilyExpenses / totalFamilyIncome) * 100)}%` }}
            />
          </div>
        </div>
      </div>

      {/* Smart Budget Details Card */}
      <div className="p-4 bg-emerald-50/50 rounded-2xl border border-emerald-100 space-y-3" id="smart-budget-calculator-widget">
        <div className="flex items-center gap-2">
          <div className="p-1 bg-emerald-100 text-brand-green rounded-lg">
            <Sparkles className="w-4 h-4" />
          </div>
          <h4 className="text-xs font-bold text-emerald-900">Orçamento Inteligente Integrado</h4>
        </div>
        <p className="text-[11px] text-emerald-800 leading-relaxed">
          Com base em sua renda mensal de <strong>R$ {totalFamilyIncome.toLocaleString('pt-BR')}</strong>, nós deduzimos a reserva de metas (<strong>R$ {totalSuggestedGoalsMonthly.toLocaleString('pt-BR')}</strong>) 
          e despesas fixas antes de liberar o seu limite seguro para gastar no mês.
        </p>
        <div className="grid grid-cols-2 gap-2 text-[10px] text-emerald-700 pt-1 border-t border-emerald-200/50">
          <div>
            <span className="block opacity-75">Reserva Metas Mensal:</span>
            <strong className="text-emerald-900">R$ {totalSuggestedGoalsMonthly.toLocaleString('pt-BR')}</strong>
          </div>
          <div>
            <span className="block opacity-75">Soma Despesas Variáveis:</span>
            <strong className="text-emerald-900">R$ {totalSpentInVariableCategories.toLocaleString('pt-BR')} / R$ {safeSpendingLimit.toLocaleString('pt-BR')}</strong>
          </div>
        </div>
      </div>

      {/* Goals Progress Widget */}
      <div className="p-4 bg-white rounded-2xl shadow-xs border border-gray-100 space-y-3 premium-card" id="card-dashboard-goals">
        <div className="flex items-center justify-between">
          <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 font-display">Progresso das Metas</h4>
          <button 
            onClick={() => onNavigate('metas')}
            className="text-[10px] font-semibold text-brand-blue flex items-center hover:underline"
          >
            <span>Ver todas</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="space-y-3">
          {state.goals.slice(0, 3).map(goal => {
            const progress = (goal.savedValue / goal.targetValue) * 100;
            return (
              <div key={goal.id} className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="font-semibold text-gray-700">{goal.name}</span>
                  <span className="text-[10px] text-gray-400">
                    R$ {goal.savedValue.toLocaleString('pt-BR')} / R$ {goal.targetValue.toLocaleString('pt-BR')}
                  </span>
                </div>
                <div className="w-full bg-gray-100 h-1.5 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-brand-blue rounded-full"
                    style={{ width: `${Math.min(100, progress)}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Intouchable emergency reserve banner */}
      <div className="p-3 bg-red-50 rounded-xl border border-red-100 flex items-center gap-3">
        <div className="p-1.5 bg-red-100 text-brand-red rounded-lg">
          <Lock className="w-4 h-4" />
        </div>
        <div className="flex-1">
          <h5 className="text-[11px] font-bold text-red-950">Reserva de Emergência Intocável</h5>
          <p className="text-[9px] text-red-700">A reserva de R$ {(state.goals.find(g => g.name.toLowerCase().includes('emergência'))?.savedValue || 30000).toLocaleString('pt-BR')} está blindada de gastos correntes.</p>
        </div>
      </div>

      {/* Important Alerts Section */}
      <div className="space-y-2.5" id="alerts-section">
        <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 font-display">Alertas Importantes ({alerts.length})</h4>
        
        {alerts.length === 0 ? (
          <div className="p-4 bg-white rounded-2xl text-center border border-gray-100 flex flex-col items-center justify-center space-y-1 py-6">
            <CheckCircle2 className="w-6 h-6 text-brand-green" />
            <h5 className="text-xs font-bold text-gray-700 mt-1">Tudo Sob Controle!</h5>
            <p className="text-[10px] text-gray-400">Nenhum limite estourado ou alerta ativo no momento.</p>
          </div>
        ) : (
          <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
            {alerts.map((alert, index) => (
              <div 
                key={index} 
                className={`p-3 rounded-xl border flex items-start gap-3 transition-colors ${
                  alert.type === 'danger' 
                    ? 'bg-red-50/70 border-red-100 text-red-900' 
                    : alert.type === 'warning'
                      ? 'bg-amber-50/70 border-amber-100 text-amber-900'
                      : 'bg-blue-50/70 border-blue-100 text-blue-900'
                }`}
                onClick={() => alert.tabLink && onNavigate(alert.tabLink)}
                role="button"
              >
                {alert.type === 'danger' ? (
                  <ShieldAlert className="w-4 h-4 text-brand-red shrink-0 mt-0.5" />
                ) : alert.type === 'warning' ? (
                  <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                ) : (
                  <Sparkles className="w-4 h-4 text-brand-blue shrink-0 mt-0.5" />
                )}
                <div className="flex-1 min-w-0">
                  <h5 className="text-[11px] font-bold truncate leading-tight">{alert.title}</h5>
                  <p className="text-[9px] opacity-80 mt-0.5 line-clamp-2">{alert.desc}</p>
                </div>
                {alert.tabLink && <ChevronRight className="w-3.5 h-3.5 opacity-50 shrink-0 mt-1" />}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
