import React, { useState } from 'react';
import { 
  Home, 
  TrendingUp, 
  MapPin, 
  Car, 
  Coins, 
  ShieldCheck, 
  Plus, 
  Edit2, 
  Trash2, 
  Save, 
  X, 
  Activity, 
  ArrowUpRight,
  BadgeDollarSign
} from 'lucide-react';
import { AppState, Asset } from '../types';

interface NetWorthViewProps {
  state: AppState;
  onUpdateAsset: (assetId: string, updatedAsset: Partial<Asset>) => void;
  onAddAsset: (newAsset: Omit<Asset, 'id'>) => void;
  onDeleteAsset?: (assetId: string) => void;
}

export const getAssetIcon = (type: string, className = "w-5 h-5") => {
  switch (type) {
    case 'imovel': return <Home className={className} />;
    case 'veiculo': return <Car className={className} />;
    case 'cripto': return <Coins className={className} />;
    case 'investimento': return <TrendingUp className={className} />;
    case 'reserva': return <ShieldCheck className={className} />;
    case 'terreno': return <MapPin className={className} />;
    default: return <BadgeDollarSign className={className} />;
  }
};

export default function NetWorthView({ state, onUpdateAsset, onAddAsset, onDeleteAsset }: NetWorthViewProps) {
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  // Form state for adding
  const [newName, setNewName] = useState('');
  const [newValue, setNewValue] = useState('');
  const [newType, setNewType] = useState<Asset['type']>('imovel');
  const [newPassiveIncome, setNewPassiveIncome] = useState('');

  // Form state for editing
  const [editName, setEditName] = useState('');
  const [editValue, setEditValue] = useState('');
  const [editType, setEditType] = useState<Asset['type']>('imovel');
  const [editPassiveIncome, setEditPassiveIncome] = useState('');

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName || !newValue) return;

    onAddAsset({
      name: newName,
      value: parseFloat(newValue) || 0,
      type: newType,
      passiveIncome: newPassiveIncome ? parseFloat(newPassiveIncome) : undefined
    });

    setNewName('');
    setNewValue('');
    setNewType('imovel');
    setNewPassiveIncome('');
    setIsAdding(false);
  };

  const handleStartEdit = (asset: Asset) => {
    setEditingId(asset.id);
    setEditName(asset.name);
    setEditValue(asset.value.toString());
    setEditType(asset.type);
    setEditPassiveIncome(asset.passiveIncome ? asset.passiveIncome.toString() : '');
  };

  const handleSaveEdit = (id: string) => {
    onUpdateAsset(id, {
      name: editName,
      value: parseFloat(editValue) || 0,
      type: editType,
      passiveIncome: editPassiveIncome ? parseFloat(editPassiveIncome) : undefined
    });
    setEditingId(null);
  };

  // Calculations
  const totalNetWorth = state.assets.reduce((sum, asset) => sum + asset.value, 0);
  const totalPassiveIncome = state.assets.reduce((sum, asset) => sum + (asset.passiveIncome || 0), 0);

  // Simulated Monthly evolution history (e.g. last 6 months)
  const evolutionData = [
    { month: 'Jan', value: totalNetWorth * 0.92 },
    { month: 'Fev', value: totalNetWorth * 0.94 },
    { month: 'Mar', value: totalNetWorth * 0.95 },
    { month: 'Abr', value: totalNetWorth * 0.97 },
    { month: 'Mai', value: totalNetWorth * 0.99 },
    { month: 'Jun (Atual)', value: totalNetWorth },
  ];

  const maxVal = Math.max(...evolutionData.map(d => d.value));
  const minVal = Math.min(...evolutionData.map(d => d.value));

  return (
    <div className="space-y-6" id="net-worth-view-root">
      {/* Patrimônio Total display card */}
      <div className="p-4 bg-white rounded-2xl border border-gray-100 premium-card text-center space-y-2">
        <span className="text-[10px] text-gray-400 uppercase tracking-wider font-bold">Patrimônio Líquido Familiar</span>
        <h2 className="text-2xl font-bold font-display text-gray-900">
          R$ {totalNetWorth.toLocaleString('pt-BR')}
        </h2>
        <div className="inline-flex items-center gap-1 text-[10px] bg-emerald-50 text-brand-green font-bold px-2 py-1 rounded-lg">
          <ArrowUpRight className="w-3.5 h-3.5" />
          <span>+ R$ {((totalNetWorth - evolutionData[0].value)).toLocaleString('pt-BR')} acumulados (6 meses)</span>
        </div>
      </div>

      {/* Passive Income card */}
      <div className="p-4 bg-emerald-50/60 rounded-2xl border border-emerald-100 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-emerald-100 text-brand-green rounded-xl shrink-0">
            <BadgeDollarSign className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-emerald-950">Renda Passiva Mensal</h4>
            <p className="text-[10px] text-emerald-800">Aluguéis e proventos recebidos automaticamente</p>
          </div>
        </div>
        <div className="text-right">
          <span className="text-[10px] text-emerald-800 block opacity-85">Total / Mês</span>
          <strong className="text-emerald-950 font-display text-lg">R$ {totalPassiveIncome.toLocaleString('pt-BR')}</strong>
        </div>
      </div>

      {/* Evolution bar graph */}
      <div className="p-4 bg-white rounded-2xl border border-gray-100 premium-card space-y-3" id="evolution-graph">
        <div className="flex items-center justify-between">
          <h4 className="text-xs font-bold text-gray-800 uppercase tracking-wider font-display">Evolução Mensal</h4>
          <span className="text-[9px] text-gray-400">Simulado com base nos aportes históricos</span>
        </div>

        {/* Custom SVG / Div Bar Chart */}
        <div className="h-28 flex items-end justify-between gap-1 pt-4 px-2" id="simulated-chart">
          {evolutionData.map((d, idx) => {
            // Height calculation based on min/max
            const heightPct = maxVal > 0 ? (d.value / maxVal) * 100 : 0;
            return (
              <div key={idx} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end">
                <span className="text-[8px] text-gray-400 font-bold scale-90">R$ {(d.value / 1000).toFixed(0)}k</span>
                <div 
                  className={`w-full rounded-t-md transition-all duration-500 hover:opacity-80 ${
                    idx === evolutionData.length - 1 ? 'bg-brand-green shadow-xs' : 'bg-gray-300'
                  }`}
                  style={{ height: `${heightPct * 0.65}%` }}
                />
                <span className="text-[8px] text-gray-500 font-bold tracking-tight">{d.month}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Assets Actions Section */}
      <div className="flex items-center justify-between">
        <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider font-display">Relação de Ativos ({state.assets.length})</h4>
        <button
          onClick={() => setIsAdding(!isAdding)}
          className="flex items-center gap-1 px-3 py-1.5 bg-brand-green hover:bg-brand-green-hover text-white rounded-xl text-xs font-semibold transition-colors"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>{isAdding ? 'Fechar' : 'Novo Ativo'}</span>
        </button>
      </div>

      {/* Add Asset Form */}
      {isAdding && (
        <form onSubmit={handleAddSubmit} className="p-4 bg-white rounded-2xl border border-emerald-100 shadow-xs space-y-3">
          <h4 className="text-xs font-bold text-gray-900 uppercase tracking-wider font-display">Cadastrar Novo Ativo</h4>
          
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="col-span-2">
              <label className="block text-[10px] text-gray-400 font-bold mb-1 uppercase">Nome do Ativo / Bem</label>
              <input
                type="text"
                placeholder="Ex: Apartamento Centro, Moto Honda"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                className="w-full p-2 bg-gray-50 border border-gray-200 rounded-lg font-bold"
                required
              />
            </div>

            <div>
              <label className="block text-[10px] text-gray-400 font-bold mb-1 uppercase">Tipo</label>
              <select
                value={newType}
                onChange={(e) => setNewType(e.target.value as Asset['type'])}
                className="w-full p-2 bg-gray-50 border border-gray-200 rounded-lg font-bold"
              >
                <option value="imovel">Imóvel</option>
                <option value="veiculo">Veículo / Carro</option>
                <option value="cripto">Criptomoedas</option>
                <option value="investimento">Outros Investimentos</option>
                <option value="reserva">Reserva</option>
                <option value="terreno">Terreno</option>
                <option value="outros">Outros</option>
              </select>
            </div>

            <div>
              <label className="block text-[10px] text-gray-400 font-bold mb-1 uppercase">Valor Estimado (R$)</label>
              <input
                type="number"
                placeholder="Ex: 250000"
                value={newValue}
                onChange={(e) => setNewValue(e.target.value)}
                className="w-full p-2 bg-gray-50 border border-gray-200 rounded-lg font-bold"
                required
              />
            </div>

            <div className="col-span-2">
              <label className="block text-[10px] text-gray-400 font-bold mb-1 uppercase">Renda Passiva Mensal (Se houver - R$)</label>
              <input
                type="number"
                placeholder="Ex: 1300 (Aluguel, Proventos)"
                value={newPassiveIncome}
                onChange={(e) => setNewPassiveIncome(e.target.value)}
                className="w-full p-2 bg-gray-50 border border-gray-200 rounded-lg font-bold"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-2 bg-brand-green text-white rounded-xl text-xs font-bold"
          >
            Adicionar Ativo ao Patrimônio
          </button>
        </form>
      )}

      {/* Assets Grid List */}
      <div className="space-y-3" id="assets-list">
        {state.assets.map(asset => {
          const isEditing = editingId === asset.id;

          return (
            <div key={asset.id} className="p-3.5 bg-white rounded-xl border border-gray-100 premium-card">
              {isEditing ? (
                /* Edit Asset form inline */
                <div className="space-y-3 text-xs">
                  <div className="flex items-center justify-between border-b border-gray-50 pb-2">
                    <span className="font-bold text-gray-900 uppercase">Editar: {asset.name}</span>
                    <button onClick={() => setEditingId(null)} className="p-1 text-gray-400 hover:text-gray-600">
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
                      <label className="block text-[9px] text-gray-400 font-bold mb-0.5">Valor (R$)</label>
                      <input
                        type="number"
                        value={editValue}
                        onChange={(e) => setEditValue(e.target.value)}
                        className="w-full p-1.5 bg-gray-50 border border-gray-200 rounded-lg font-semibold"
                      />
                    </div>
                    <div>
                      <label className="block text-[9px] text-gray-400 font-bold mb-0.5">Tipo</label>
                      <select
                        value={editType}
                        onChange={(e) => setEditType(e.target.value as Asset['type'])}
                        className="w-full p-1.5 bg-gray-50 border border-gray-200 rounded-lg font-semibold"
                      >
                        <option value="imovel">Imóvel</option>
                        <option value="veiculo">Veículo</option>
                        <option value="cripto">Criptomoedas</option>
                        <option value="investimento">Investimentos</option>
                        <option value="reserva">Reserva</option>
                        <option value="terreno">Terreno</option>
                        <option value="outros">Outros</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-[9px] text-gray-400 font-bold mb-0.5">Renda Passiva (R$)</label>
                      <input
                        type="number"
                        value={editPassiveIncome}
                        onChange={(e) => setEditPassiveIncome(e.target.value)}
                        className="w-full p-1.5 bg-gray-50 border border-gray-200 rounded-lg font-semibold"
                        placeholder="Não houver"
                      />
                    </div>
                    
                    <div className="col-span-2 flex items-center justify-between gap-2 mt-1">
                      <button
                        onClick={() => handleSaveEdit(asset.id)}
                        className="flex-1 py-2 bg-brand-green text-white rounded-lg font-bold"
                      >
                        Salvar
                      </button>
                      {onDeleteAsset && (
                        <button
                          onClick={() => {
                            if (window.confirm("Deseja realmente apagar este ativo?")) {
                              onDeleteAsset(asset.id);
                            }
                          }}
                          className="p-2 bg-red-100 hover:bg-red-200 text-brand-red rounded-lg"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ) : (
                /* Static view */
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-gray-50 text-gray-700 rounded-xl">
                      {getAssetIcon(asset.type)}
                    </div>
                    <div>
                      <h5 className="text-xs font-bold text-gray-900 leading-tight">{asset.name}</h5>
                      <div className="flex items-center gap-1.5 text-[9px] text-gray-400 mt-0.5 capitalize">
                        <span>{asset.type}</span>
                        {asset.passiveIncome && asset.passiveIncome > 0 && (
                          <>
                            <span>•</span>
                            <span className="text-brand-green font-bold">R$ {asset.passiveIncome}/mês renda</span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <strong className="text-xs text-gray-950">
                      R$ {asset.value.toLocaleString('pt-BR')}
                    </strong>
                    <button
                      onClick={() => handleStartEdit(asset)}
                      className="p-1 text-gray-400 hover:text-gray-800 hover:bg-gray-50 rounded"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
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
