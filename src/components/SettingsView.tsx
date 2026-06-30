import React, { useState } from 'react';
import { 
  Settings2, 
  DollarSign, 
  CreditCard, 
  RefreshCw, 
  Sparkles, 
  Lock, 
  Sliders, 
  CheckCircle2, 
  HelpCircle,
  Car,
  ShieldCheck,
  AlertTriangle
} from 'lucide-react';
import { AppState } from '../types';

interface SettingsViewProps {
  state: AppState;
  onUpdateGlobalIncome: (variableIncome: number, rentIncome: number) => void;
  onUpdateIPVASeguro: (ipvaActive: boolean, seguroActive: boolean) => void;
  onUpdateCardSettings: (realLimit: number, recommendedLimit: number, closingDay: number, dueDay: number) => void;
  onResetData: () => void;
}

export default function SettingsView({ 
  state, 
  onUpdateGlobalIncome, 
  onUpdateIPVASeguro, 
  onUpdateCardSettings,
  onResetData 
}: SettingsViewProps) {
  
  // Income States
  const [variableIncome, setVariableIncome] = useState(state.variableIncome.toString());
  const [rentIncome, setRentIncome] = useState(state.rentPassiveIncome.toString());

  // IPVA & Seguro States
  const [ipvaActive, setIpvaActive] = useState(state.ipvaActive);
  const [seguroActive, setSeguroActive] = useState(state.seguroActive);

  // Card Settings States
  const [realLimit, setRealLimit] = useState(state.creditCard.realLimit.toString());
  const [recLimit, setRecLimit] = useState(state.creditCard.recommendedLimit.toString());
  const [closingDay, setClosingDay] = useState(state.creditCard.closingDay.toString());
  const [dueDay, setDueDay] = useState(state.creditCard.dueDay.toString());

  // Alerts feedback
  const [alertMsg, setAlertMsg] = useState<string | null>(null);

  const handleSaveIncome = (e: React.FormEvent) => {
    e.preventDefault();
    const varNum = parseFloat(variableIncome);
    const rentNum = parseFloat(rentIncome);
    if (!isNaN(varNum) && !isNaN(rentNum)) {
      onUpdateGlobalIncome(varNum, rentNum);
      showSuccess("Rendas e Proventos atualizados com sucesso!");
    }
  };

  const handleSaveIPVASeguro = () => {
    onUpdateIPVASeguro(ipvaActive, seguroActive);
    showSuccess("Seguro e IPVA atualizados! Fluxos de metas recalculados.");
  };

  const handleSaveCard = (e: React.FormEvent) => {
    e.preventDefault();
    const realNum = parseFloat(realLimit);
    const recNum = parseFloat(recLimit);
    const closingNum = parseInt(closingDay);
    const dueNum = parseInt(dueDay);

    if (!isNaN(realNum) && !isNaN(recNum) && !isNaN(closingNum) && !isNaN(dueNum)) {
      onUpdateCardSettings(realNum, recNum, closingNum, dueNum);
      showSuccess("Configurações do Cartão Nubank salvas!");
    }
  };

  const showSuccess = (msg: string) => {
    setAlertMsg(msg);
    setTimeout(() => {
      setAlertMsg(null);
    }, 3000);
  };

  const handleResetConfirm = () => {
    if (window.confirm("Atenção: Isso irá resetar todos os dados cadastrados de volta para as configurações iniciais padrão. Continuar?")) {
      onResetData();
      showSuccess("Dados restaurados com sucesso!");
      // Reload states locally
      setTimeout(() => {
        window.location.reload();
      }, 500);
    }
  };

  return (
    <div className="space-y-6" id="settings-view-root">
      
      {/* Dynamic Success Alert Feedback Banner */}
      {alertMsg && (
        <div className="p-3 bg-emerald-50 border border-emerald-100 rounded-xl text-emerald-800 text-xs font-semibold flex items-center gap-2 animate-fadeIn">
          <CheckCircle2 className="w-4 h-4 text-brand-green" />
          <span>{alertMsg}</span>
        </div>
      )}

      {/* Renda Pessoal Familiar */}
      <div className="p-4 bg-white rounded-2xl border border-gray-100 premium-card space-y-4">
        <div className="flex items-center gap-2 border-b border-gray-50 pb-2">
          <div className="p-1 bg-emerald-50 text-brand-green rounded-lg">
            <DollarSign className="w-4 h-4" />
          </div>
          <h4 className="text-xs font-bold text-gray-800 uppercase tracking-wider font-display">Rendas Globais da Família</h4>
        </div>

        <form onSubmit={handleSaveIncome} className="space-y-3.5 text-xs">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[10px] text-gray-400 font-bold mb-1 uppercase">Renda Variável Estimada (R$)</label>
              <input
                type="number"
                value={variableIncome}
                onChange={(e) => setVariableIncome(e.target.value)}
                className="w-full p-2 bg-gray-50 border border-gray-200 rounded-lg font-bold"
              />
            </div>

            <div>
              <label className="block text-[10px] text-gray-400 font-bold mb-1 uppercase">Aluguel Recebido (Proventos R$)</label>
              <input
                type="number"
                value={rentIncome}
                onChange={(e) => setRentIncome(e.target.value)}
                className="w-full p-2 bg-gray-50 border border-gray-200 rounded-lg font-bold"
              />
            </div>
          </div>
          
          <button
            type="submit"
            className="w-full py-2 bg-brand-green hover:bg-brand-green-hover text-white rounded-xl text-xs font-bold shadow-xs transition-colors"
          >
            Salvar Valores de Renda
          </button>
        </form>
      </div>

      {/* IPVA and Seguro redirections switch */}
      <div className="p-4 bg-white rounded-2xl border border-gray-100 premium-card space-y-4">
        <div className="flex items-center gap-2 border-b border-gray-50 pb-2">
          <div className="p-1 bg-amber-50 text-amber-500 rounded-lg">
            <Sliders className="w-4 h-4" />
          </div>
          <h4 className="text-xs font-bold text-gray-800 uppercase tracking-wider font-display">IPVA & Seguro (Redirecionamento)</h4>
        </div>

        <p className="text-[10px] text-gray-400 leading-relaxed">
          Ative ou desative as parcelas de IPVA e Seguro. Quando marcados como desativados/quitados, o Orçamento Inteligente irá automaticamente somar esses valores (R$ 450 + R$ 350) para acelerar suas Metas!
        </p>

        <div className="space-y-3">
          <div className="flex items-center justify-between p-2.5 bg-gray-50 rounded-xl">
            <span className="text-xs font-bold text-gray-700 flex items-center gap-1.5">
              <Car className="w-4 h-4 text-gray-500" /> IPVA Ativo (R$ 450/mês)
            </span>
            <input
              type="checkbox"
              checked={ipvaActive}
              onChange={(e) => {
                setIpvaActive(e.target.checked);
                // Trigger auto update on change
                onUpdateIPVASeguro(e.target.checked, seguroActive);
              }}
              className="w-4 h-4 accent-emerald-500 cursor-pointer"
            />
          </div>

          <div className="flex items-center justify-between p-2.5 bg-gray-50 rounded-xl">
            <span className="text-xs font-bold text-gray-700 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-gray-500" /> Seguro Ativo (R$ 350/mês)
            </span>
            <input
              type="checkbox"
              checked={seguroActive}
              onChange={(e) => {
                setSeguroActive(e.target.checked);
                // Trigger auto update on change
                onUpdateIPVASeguro(ipvaActive, e.target.checked);
              }}
              className="w-4 h-4 accent-emerald-500 cursor-pointer"
            />
          </div>
        </div>
      </div>

      {/* Cartão Nubank Details Form */}
      <div className="p-4 bg-white rounded-2xl border border-gray-100 premium-card space-y-4">
        <div className="flex items-center gap-2 border-b border-gray-50 pb-2">
          <div className="p-1 bg-purple-50 text-purple-700 rounded-lg">
            <CreditCard className="w-4 h-4" />
          </div>
          <h4 className="text-xs font-bold text-gray-800 uppercase tracking-wider font-display">Configurações Cartão Nubank</h4>
        </div>

        <form onSubmit={handleSaveCard} className="space-y-3.5 text-xs">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[10px] text-gray-400 font-bold mb-1 uppercase">Limite Real (R$)</label>
              <input
                type="number"
                value={realLimit}
                onChange={(e) => setRealLimit(e.target.value)}
                className="w-full p-2 bg-gray-50 border border-gray-200 rounded-lg font-bold"
              />
            </div>

            <div>
              <label className="block text-[10px] text-gray-400 font-bold mb-1 uppercase">Limite Recomendado (R$)</label>
              <input
                type="number"
                value={recLimit}
                onChange={(e) => setRecLimit(e.target.value)}
                className="w-full p-2 bg-gray-50 border border-gray-200 rounded-lg font-bold"
              />
            </div>

            <div>
              <label className="block text-[10px] text-gray-400 font-bold mb-1 uppercase">Dia do Fechamento (27/28)</label>
              <input
                type="number"
                value={closingDay}
                onChange={(e) => setClosingDay(e.target.value)}
                className="w-full p-2 bg-gray-50 border border-gray-200 rounded-lg font-bold"
                min="1"
                max="31"
              />
            </div>

            <div>
              <label className="block text-[10px] text-gray-400 font-bold mb-1 uppercase">Dia de Vencimento (04)</label>
              <input
                type="number"
                value={dueDay}
                onChange={(e) => setDueDay(e.target.value)}
                className="w-full p-2 bg-gray-50 border border-gray-200 rounded-lg font-bold"
                min="1"
                max="31"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-2 bg-purple-800 hover:bg-purple-900 text-white rounded-xl text-xs font-bold shadow-xs transition-colors"
          >
            Salvar Dados do Cartão
          </button>
        </form>
      </div>

      {/* Admin Utilities / Factory Reset */}
      <div className="p-4 bg-red-50/50 rounded-2xl border border-red-100 space-y-3">
        <h5 className="text-xs font-bold text-red-950 flex items-center gap-1.5">
          <AlertTriangle className="w-4 h-4 text-brand-red shrink-0" /> Restauração de Segurança
        </h5>
        <p className="text-[10px] text-red-700 leading-normal">
          Se você deseja limpar todos os lançamentos adicionados manualmente e retornar o aplicativo ao estado inicial com os dados sugeridos da família e da empresa <strong>D&V Comunicação</strong>, utilize a opção abaixo:
        </p>
        <button
          onClick={handleResetConfirm}
          className="w-full py-2 bg-red-100 hover:bg-red-200 text-brand-red rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Restaurar Dados Originais</span>
        </button>
      </div>

    </div>
  );
}
