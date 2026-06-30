import React, { useState } from 'react';
import { 
  Target, 
  Plus, 
  Calendar, 
  TrendingUp, 
  PiggyBank, 
  MapPin, 
  Plane, 
  Car, 
  Home, 
  ShieldCheck, 
  DollarSign, 
  ChevronRight,
  Edit2,
  Trash2,
  Save,
  X,
  Lock
} from 'lucide-react';
import { AppState, Goal } from '../types';

interface GoalsViewProps {
  state: AppState;
  onUpdateGoal: (goalId: string, updatedGoal: Partial<Goal>) => void;
  onAddGoal: (newGoal: Omit<Goal, 'id'>) => void;
  onDeleteGoal?: (goalId: string) => void;
}

export const getGoalIcon = (iconName: string, className = "w-5 h-5") => {
  switch (iconName) {
    case 'Plane': return <Plane className={className} />;
    case 'Car': return <Car className={className} />;
    case 'MapPin': return <MapPin className={className} />;
    case 'Home': return <Home className={className} />;
    case 'ShieldCheck': return <ShieldCheck className={className} />;
    default: return <Target className={className} />;
  }
};

export default function GoalsView({ state, onUpdateGoal, onAddGoal, onDeleteGoal }: GoalsViewProps) {
  const [isAdding, setIsAdding] = useState(false);
  const [editingGoalId, setEditingGoalId] = useState<string | null>(null);
  const [aporteInput, setAporteInput] = useState<{ [key: string]: string }>({});

  // Form states for adding goal
  const [newName, setNewName] = useState('');
  const [newTarget, setNewTarget] = useState('');
  const [newSaved, setNewSaved] = useState('');
  const [newSuggested, setNewSuggested] = useState('');
  const [newDate, setNewDate] = useState('');
  const [newIcon, setNewIcon] = useState('Target');

  // Form states for editing goal
  const [editName, setEditName] = useState('');
  const [editTarget, setEditTarget] = useState('');
  const [editSaved, setEditSaved] = useState('');
  const [editSuggested, setEditSuggested] = useState('');
  const [editDate, setEditDate] = useState('');
  const [editIcon, setEditIcon] = useState('Target');

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName || !newTarget) return;

    onAddGoal({
      name: newName,
      targetValue: parseFloat(newTarget) || 0,
      savedValue: parseFloat(newSaved) || 0,
      suggestedMonthly: parseFloat(newSuggested) || 0,
      targetDate: newDate || new Date().toISOString().split('T')[0],
      iconName: newIcon
    });

    // Reset fields
    setNewName('');
    setNewTarget('');
    setNewSaved('');
    setNewSuggested('');
    setNewDate('');
    setNewIcon('Target');
    setIsAdding(false);
  };

  const handleStartEdit = (goal: Goal) => {
    setEditingGoalId(goal.id);
    setEditName(goal.name);
    setEditTarget(goal.targetValue.toString());
    setEditSaved(goal.savedValue.toString());
    setEditSuggested(goal.suggestedMonthly.toString());
    setEditDate(goal.targetDate);
    setEditIcon(goal.iconName);
  };

  const handleSaveEdit = (id: string) => {
    onUpdateGoal(id, {
      name: editName,
      targetValue: parseFloat(editTarget) || 0,
      savedValue: parseFloat(editSaved) || 0,
      suggestedMonthly: parseFloat(editSuggested) || 0,
      targetDate: editDate,
      iconName: editIcon
    });
    setEditingGoalId(null);
  };

  const handleQuickAporte = (goalId: string, currentValue: number) => {
    const amount = parseFloat(aporteInput[goalId]);
    if (isNaN(amount) || amount <= 0) return;

    onUpdateGoal(goalId, {
      savedValue: currentValue + amount
    });

    setAporteInput(prev => ({ ...prev, [goalId]: '' }));
  };

  // Cumulative numbers
  const totalTarget = state.goals.reduce((acc, g) => acc + g.targetValue, 0);
  const totalSaved = state.goals.reduce((acc, g) => acc + g.savedValue, 0);
  const totalSuggestedMonthly = state.goals.reduce((acc, g) => acc + g.suggestedMonthly, 0);
  const aggregatePct = totalTarget > 0 ? (totalSaved / totalTarget) * 100 : 0;

  return (
    <div className="space-y-6" id="goals-view-root">
      
      {/* Overview stats header */}
      <div className="p-4 bg-white rounded-2xl border border-gray-100 premium-card space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-[10px] text-gray-400 uppercase tracking-wider font-bold">Resumo das Metas</span>
            <h3 className="text-sm font-bold text-gray-800 font-display">Aceleração de Sonhos Familiares</h3>
          </div>
          <button
            onClick={() => setIsAdding(!isAdding)}
            className="flex items-center gap-1 px-3 py-1.5 bg-brand-blue hover:bg-brand-blue-hover text-white rounded-xl text-xs font-semibold shadow-xs transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>{isAdding ? 'Fechar' : 'Nova Meta'}</span>
          </button>
        </div>

        {/* Global Progress Bar */}
        <div className="space-y-1.5">
          <div className="flex justify-between text-xs text-gray-600">
            <span>Poupança Total Acumulada</span>
            <span className="font-bold">
              R$ {totalSaved.toLocaleString('pt-BR')} / R$ {totalTarget.toLocaleString('pt-BR')} ({aggregatePct.toFixed(0)}%)
            </span>
          </div>
          <div className="w-full bg-gray-100 h-2.5 rounded-full overflow-hidden">
            <div 
              className="h-full bg-brand-blue rounded-full transition-all duration-500"
              style={{ width: `${Math.min(100, aggregatePct)}%` }}
            />
          </div>
          <div className="flex justify-between text-[10px] text-gray-400">
            <span>Aporte mensal total sugerido: R$ {totalSuggestedMonthly.toLocaleString('pt-BR')}</span>
            <span>Faltam R$ {(totalTarget - totalSaved).toLocaleString('pt-BR')}</span>
          </div>
        </div>
      </div>

      {/* Add New Goal Card Form */}
      {isAdding && (
        <form onSubmit={handleAddSubmit} className="p-4 bg-white rounded-2xl border border-blue-100 space-y-3 shadow-xs animate-fadeIn">
          <h4 className="text-xs font-bold text-gray-900 uppercase tracking-wider font-display">Cadastrar Nova Meta</h4>
          
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="col-span-2">
              <label className="block text-[10px] text-gray-400 font-bold mb-1 uppercase">Nome do Sonho / Meta</label>
              <input
                type="text"
                placeholder="Ex: Viagem de Férias, Compra de Moto"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                className="w-full p-2 bg-gray-50 border border-gray-200 rounded-lg font-bold text-gray-900"
                required
              />
            </div>

            <div>
              <label className="block text-[10px] text-gray-400 font-bold mb-1 uppercase">Valor Objetivo (R$)</label>
              <input
                type="number"
                placeholder="Ex: 15000"
                value={newTarget}
                onChange={(e) => setNewTarget(e.target.value)}
                className="w-full p-2 bg-gray-50 border border-gray-200 rounded-lg font-bold"
                required
              />
            </div>

            <div>
              <label className="block text-[10px] text-gray-400 font-bold mb-1 uppercase">Valor Já Guardado (R$)</label>
              <input
                type="number"
                placeholder="Ex: 2000"
                value={newSaved}
                onChange={(e) => setNewSaved(e.target.value)}
                className="w-full p-2 bg-gray-50 border border-gray-200 rounded-lg font-bold"
              />
            </div>

            <div>
              <label className="block text-[10px] text-gray-400 font-bold mb-1 uppercase">Aporte Sugerido Mensal (R$)</label>
              <input
                type="number"
                placeholder="Ex: 500"
                value={newSuggested}
                onChange={(e) => setNewSuggested(e.target.value)}
                className="w-full p-2 bg-gray-50 border border-gray-200 rounded-lg font-bold"
              />
            </div>

            <div>
              <label className="block text-[10px] text-gray-400 font-bold mb-1 uppercase">Data Limite Estimada</label>
              <input
                type="date"
                value={newDate}
                onChange={(e) => setNewDate(e.target.value)}
                className="w-full p-2 bg-gray-50 border border-gray-200 rounded-lg font-bold"
              />
            </div>

            <div className="col-span-2">
              <label className="block text-[10px] text-gray-400 font-bold mb-1 uppercase">Ícone Temático</label>
              <div className="grid grid-cols-5 gap-2">
                {[
                  { name: 'Plane', label: 'Viagem' },
                  { name: 'Car', label: 'Carro' },
                  { name: 'MapPin', label: 'Terreno' },
                  { name: 'Home', label: 'Kitnets' },
                  { name: 'ShieldCheck', label: 'Reserva' }
                ].map(item => (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() => setNewIcon(item.name)}
                    className={`p-2.5 rounded-lg border text-xs flex flex-col items-center gap-1 transition-all ${
                      newIcon === item.name 
                        ? 'border-brand-blue bg-blue-50 text-brand-blue font-semibold' 
                        : 'border-gray-100 hover:bg-gray-50 text-gray-400'
                    }`}
                  >
                    {getGoalIcon(item.name, "w-4 h-4")}
                    <span className="text-[8px] tracking-tight">{item.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-2 bg-brand-blue text-white rounded-xl text-xs font-bold shadow-sm mt-1"
          >
            Adicionar Meta
          </button>
        </form>
      )}

      {/* Goals Cards List */}
      <div className="space-y-4" id="goals-cards-list">
        {state.goals.map(goal => {
          const isEditing = editingGoalId === goal.id;
          const progress = goal.targetValue > 0 ? (goal.savedValue / goal.targetValue) * 100 : 0;
          const isEmergency = goal.name.toLowerCase().includes('emergência');

          return (
            <div 
              key={goal.id} 
              className={`p-4 bg-white rounded-2xl border transition-all ${
                isEmergency 
                  ? 'border-red-100 bg-red-50/5' 
                  : progress >= 100 
                    ? 'border-emerald-100 bg-emerald-50/5' 
                    : 'border-gray-100'
              } premium-card`}
            >
              {isEditing ? (
                /* Edit Single Goal Form */
                <div className="space-y-3 text-xs">
                  <div className="flex items-center justify-between border-b border-gray-50 pb-2">
                    <span className="font-bold text-gray-900 uppercase">Editar: {goal.name}</span>
                    <button onClick={() => setEditingGoalId(null)} className="p-1 text-gray-400 hover:text-gray-600">
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[9px] text-gray-400 font-bold mb-0.5">Nome</label>
                      <input
                        type="text"
                        value={editName}
                        onChange={(e) => setEditName(e.target.value)}
                        className="w-full p-1.5 bg-gray-50 border border-gray-200 rounded-lg font-semibold text-gray-900"
                      />
                    </div>
                    <div>
                      <label className="block text-[9px] text-gray-400 font-bold mb-0.5">Meta Valor (R$)</label>
                      <input
                        type="number"
                        value={editTarget}
                        onChange={(e) => setEditTarget(e.target.value)}
                        className="w-full p-1.5 bg-gray-50 border border-gray-200 rounded-lg font-semibold"
                      />
                    </div>
                    <div>
                      <label className="block text-[9px] text-gray-400 font-bold mb-0.5">Já Guardado (R$)</label>
                      <input
                        type="number"
                        value={editSaved}
                        onChange={(e) => setEditSaved(e.target.value)}
                        className="w-full p-1.5 bg-gray-50 border border-gray-200 rounded-lg font-semibold"
                      />
                    </div>
                    <div>
                      <label className="block text-[9px] text-gray-400 font-bold mb-0.5">Aporte Sugerido (R$)</label>
                      <input
                        type="number"
                        value={editSuggested}
                        onChange={(e) => setEditSuggested(e.target.value)}
                        className="w-full p-1.5 bg-gray-50 border border-gray-200 rounded-lg font-semibold"
                      />
                    </div>
                    <div>
                      <label className="block text-[9px] text-gray-400 font-bold mb-0.5">Data Limite</label>
                      <input
                        type="date"
                        value={editDate}
                        onChange={(e) => setEditDate(e.target.value)}
                        className="w-full p-1.5 bg-gray-50 border border-gray-200 rounded-lg font-semibold"
                      />
                    </div>
                    <div className="flex items-end justify-between">
                      <button
                        onClick={() => handleSaveEdit(goal.id)}
                        className="flex-1 py-1.5 bg-brand-green text-white rounded-lg font-bold text-[10px] text-center hover:bg-brand-green-hover"
                      >
                        Salvar
                      </button>
                      {onDeleteGoal && !isEmergency && (
                        <button
                          onClick={() => {
                            if (window.confirm("Deseja realmente apagar esta meta?")) {
                              onDeleteGoal(goal.id);
                            }
                          }}
                          className="ml-2 p-1.5 bg-red-100 hover:bg-red-200 text-brand-red rounded-lg"
                          type="button"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ) : (
                /* Regular Card Layout */
                <div className="space-y-3">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`p-2.5 rounded-xl text-white ${
                        isEmergency 
                          ? 'bg-red-500' 
                          : progress >= 100 
                            ? 'bg-emerald-500' 
                            : 'bg-brand-blue'
                      }`}>
                        {getGoalIcon(goal.iconName)}
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-gray-900 leading-tight flex items-center gap-1">
                          {goal.name}
                          {isEmergency && <Lock className="w-3 h-3 text-red-500" title="Reserva de Emergência Intocável" />}
                        </h4>
                        <span className="text-[9px] text-gray-400 flex items-center gap-1 mt-0.5">
                          <Calendar className="w-3 h-3" />
                          Alcançar até {new Date(goal.targetDate).toLocaleDateString('pt-BR', { month: 'short', year: 'numeric' })}
                        </span>
                      </div>
                    </div>

                    <button
                      onClick={() => handleStartEdit(goal)}
                      className="p-1 text-gray-400 hover:text-gray-800 rounded-md hover:bg-gray-50 transition-colors"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Progress info */}
                  <div className="space-y-1 pt-1">
                    <div className="flex justify-between text-[10px] text-gray-500">
                      <span>Guardado: <strong>R$ {goal.savedValue.toLocaleString('pt-BR')}</strong></span>
                      <span>Objetivo: R$ {goal.targetValue.toLocaleString('pt-BR')}</span>
                    </div>
                    <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
                      <div 
                        className={`h-full rounded-full transition-all duration-300 ${
                          isEmergency ? 'bg-red-500' : progress >= 100 ? 'bg-emerald-500' : 'bg-brand-blue'
                        }`}
                        style={{ width: `${Math.min(100, progress)}%` }}
                      />
                    </div>
                    <div className="flex justify-between text-[9px] font-bold text-gray-400 pt-0.5">
                      <span className={progress >= 100 ? 'text-brand-green' : 'text-brand-blue'}>
                        {progress.toFixed(0)}% Concluído
                      </span>
                      <span>Aporte sugerido: R$ {goal.suggestedMonthly.toLocaleString('pt-BR')}/mês</span>
                    </div>
                  </div>

                  {/* Quick deposit form */}
                  <div className="flex gap-2 items-center pt-2 border-t border-gray-50">
                    <div className="relative flex-1">
                      <span className="absolute left-2.5 top-1 text-[10px] text-gray-400 font-bold">R$</span>
                      <input
                        type="number"
                        placeholder="Novo aporte..."
                        value={aporteInput[goal.id] || ''}
                        onChange={(e) => setAporteInput(prev => ({ ...prev, [goal.id]: e.target.value }))}
                        className="w-full pl-7 pr-2 py-1 bg-gray-50 border border-gray-100 rounded-lg text-[10px] focus:outline-hidden"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => handleQuickAporte(goal.id, goal.savedValue)}
                      className="px-3 py-1 bg-brand-blue hover:bg-brand-blue-hover text-white rounded-lg text-[10px] font-bold"
                    >
                      Aportar
                    </button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
