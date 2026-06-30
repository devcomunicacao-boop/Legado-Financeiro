export interface Category {
  id: string;
  name: string;
  limit: number;
  spent: number;
  iconName: string;
}

export interface CreditCard {
  brand: string;
  realLimit: number;
  recommendedLimit: number;
  closingDay: number;
  dueDay: number;
  cashback: number;
  // Allocation of card expenses
  splits: {
    familia: number;
    empresa: number;
    parcelados: number;
    metas: number;
    outros: number;
  };
}

export interface BusinessFinances {
  name: string;
  currentRevenue: number;
  revenueGoal: number;
  activeClients: number;
  clientsGoal: number;
  // Fixed/variable expenses of the business
  proLabore: number;
  facebookAds: number;
  tools: number;
  accountant: number;
  inss: number;
  ir: number;
  digitalCertificate: number;
  commission: number;
  donation: number;
  businessReserve: number;
  otherExpenses: number;
}

export interface Goal {
  id: string;
  name: string;
  targetValue: number;
  savedValue: number;
  suggestedMonthly: number;
  targetDate: string;
  iconName: string;
}

export interface Asset {
  id: string;
  name: string;
  value: number;
  type: 'imovel' | 'reserva' | 'cripto' | 'investimento' | 'veiculo' | 'terreno' | 'outros';
  passiveIncome?: number;
}

export interface Transaction {
  id: string;
  date: string; // YYYY-MM-DD
  amount: number;
  category: string;
  type: 'receita' | 'despesa';
  area: 'familia' | 'empresa' | 'cartao' | 'meta' | 'patrimonio';
  paymentMethod: string;
  observation?: string;
}

export interface AppState {
  variableIncome: number;
  rentPassiveIncome: number;
  ipvaActive: boolean;
  ipvaValue: number;
  seguroActive: boolean;
  seguroValue: number;
  categories: Category[];
  creditCard: CreditCard;
  business: BusinessFinances;
  goals: Goal[];
  assets: Asset[];
  transactions: Transaction[];
}

export const DEFAULT_CATEGORIES: Category[] = [
  { id: '1', name: 'Supermercado', limit: 1500, spent: 1250, iconName: 'ShoppingCart' },
  { id: '2', name: 'Farmácia', limit: 300, spent: 120, iconName: 'Pill' },
  { id: '3', name: 'Gasolina', limit: 800, spent: 680, iconName: 'Fuel' },
  { id: '4', name: 'Lazer', limit: 1000, spent: 850, iconName: 'Smile' },
  { id: '5', name: 'Compras online', limit: 1200, spent: 1020, iconName: 'Globe' },
  { id: '6', name: 'Pet', limit: 400, spent: 390, iconName: 'Dog' },
  { id: '7', name: 'Luz', limit: 300, spent: 220, iconName: 'Zap' },
  { id: '8', name: 'Água', limit: 100, spent: 85, iconName: 'Droplet' },
  { id: '9', name: 'Internet', limit: 150, spent: 150, iconName: 'Wifi' },
  { id: '10', name: 'Celular', limit: 100, spent: 90, iconName: 'Phone' },
  { id: '11', name: 'Plano de saúde', limit: 1200, spent: 1200, iconName: 'HeartPulse' },
  { id: '12', name: 'Academia', limit: 250, spent: 250, iconName: 'Dumbbell' },
  { id: '13', name: 'Streaming', limit: 120, spent: 110, iconName: 'Tv' },
  { id: '14', name: 'Plano odontológico', limit: 150, spent: 150, iconName: 'Activity' },
  { id: '15', name: 'Google/Apple', limit: 80, spent: 75, iconName: 'AppWindow' },
  { id: '16', name: 'Associação', limit: 100, spent: 100, iconName: 'Users' },
  { id: '17', name: 'Seguro', limit: 350, spent: 350, iconName: 'ShieldAlert' },
  { id: '18', name: 'IPVA', limit: 450, spent: 450, iconName: 'CarFront' },
  { id: '19', name: 'Outros', limit: 500, spent: 120, iconName: 'HelpCircle' }
];

export const DEFAULT_CREDIT_CARD: CreditCard = {
  brand: 'Nubank',
  realLimit: 30000,
  recommendedLimit: 8000,
  closingDay: 27,
  dueDay: 4,
  cashback: 185.50,
  splits: {
    familia: 4200,
    empresa: 1800,
    parcelados: 1200,
    metas: 500,
    outros: 300
  }
};

export const DEFAULT_BUSINESS: BusinessFinances = {
  name: 'D&V Comunicação',
  currentRevenue: 28500,
  revenueGoal: 40000,
  activeClients: 14,
  clientsGoal: 20,
  proLabore: 8000,
  facebookAds: 3000,
  tools: 800,
  accountant: 600,
  inss: 500,
  ir: 1200,
  digitalCertificate: 50,
  commission: 1500,
  donation: 300,
  businessReserve: 2000,
  otherExpenses: 450
};

export const DEFAULT_GOALS: Goal[] = [
  { id: 'g1', name: 'Viagem', targetValue: 20000, savedValue: 8000, suggestedMonthly: 1000, targetDate: '2026-12-31', iconName: 'Plane' },
  { id: 'g2', name: 'Troca de carro', targetValue: 80000, savedValue: 35000, suggestedMonthly: 2500, targetDate: '2027-07-31', iconName: 'Car' },
  { id: 'g3', name: 'Compra de terreno', targetValue: 100000, savedValue: 20000, suggestedMonthly: 3000, targetDate: '2028-12-31', iconName: 'MapPin' },
  { id: 'g4', name: 'Construção de kitnets', targetValue: 150000, savedValue: 15000, suggestedMonthly: 4000, targetDate: '2029-06-30', iconName: 'Home' },
  { id: 'g5', name: 'Reserva de emergência', targetValue: 50000, savedValue: 30000, suggestedMonthly: 1500, targetDate: '2027-12-31', iconName: 'ShieldCheck' }
];

export const DEFAULT_ASSETS: Asset[] = [
  { id: 'a1', name: 'Casa própria', value: 450000, type: 'imovel' },
  { id: 'a2', name: 'Apartamento alugado', value: 220000, type: 'imovel', passiveIncome: 1300 },
  { id: 'a3', name: 'Reserva de emergência', value: 30000, type: 'reserva' },
  { id: 'a4', name: 'Criptomoedas', value: 15000, type: 'cripto' },
  { id: 'a5', name: 'Outros investimentos', value: 40000, type: 'investimento' },
  { id: 'a6', name: 'Carro', value: 65000, type: 'veiculo' }
];

export const DEFAULT_TRANSACTIONS: Transaction[] = [
  { id: 't1', date: '2026-06-28', amount: 8000, category: 'Pró-labore', type: 'receita', area: 'familia', paymentMethod: 'Transferência', observation: 'Retirada D&V Comunicação' },
  { id: 't2', date: '2026-06-10', amount: 1300, category: 'Aluguel recebido', type: 'receita', area: 'patrimonio', paymentMethod: 'Depósito', observation: 'Aluguel do apartamento' },
  { id: 't3', date: '2026-06-25', amount: 4500, category: 'Renda Variável Extra', type: 'receita', area: 'familia', paymentMethod: 'PIX', observation: 'Trabalho freelancer' },
  { id: 't4', date: '2026-06-15', amount: 1250, category: 'Supermercado', type: 'despesa', area: 'familia', paymentMethod: 'Cartão de Crédito', observation: 'Compras do mês Carrefour' },
  { id: 't5', date: '2026-06-18', amount: 680, category: 'Gasolina', type: 'despesa', area: 'familia', paymentMethod: 'Cartão de Crédito', observation: 'Abastecimento Posto BR' },
  { id: 't6', date: '2026-06-20', amount: 390, category: 'Pet', type: 'despesa', area: 'familia', paymentMethod: 'PIX', observation: 'Ração e veterinário Bob' },
  { id: 't7', date: '2026-06-05', amount: 350, category: 'Seguro', type: 'despesa', area: 'familia', paymentMethod: 'Débito Automático', observation: 'Seguro do carro parcelado' },
  { id: 't8', date: '2026-06-05', amount: 450, category: 'IPVA', type: 'despesa', area: 'familia', paymentMethod: 'Boleto', observation: 'IPVA 2026 parcela 5/10' },
  { id: 't9', date: '2026-06-02', amount: 3000, category: 'Meta/Facebook Ads', type: 'despesa', area: 'empresa', paymentMethod: 'Cartão de Crédito', observation: 'Anúncios de tráfego clientes' },
  { id: 't10', date: '2026-06-05', amount: 800, category: 'Ferramentas', type: 'despesa', area: 'empresa', paymentMethod: 'Cartão de Crédito', observation: 'Adobe, Canva, Slack, Zoom' },
  { id: 't11', date: '2026-06-12', amount: 1500, category: 'Viagem', type: 'despesa', area: 'meta', paymentMethod: 'PIX', observation: 'Aporte poupança viagem' }
];
