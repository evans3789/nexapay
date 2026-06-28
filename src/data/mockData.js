// Revenue chart data - 12 months
export const revenueData = [
  { month: 'Jan', revenue: 42000, expenses: 28000, profit: 14000 },
  { month: 'Feb', revenue: 51000, expenses: 31000, profit: 20000 },
  { month: 'Mar', revenue: 47000, expenses: 29000, profit: 18000 },
  { month: 'Apr', revenue: 63000, expenses: 35000, profit: 28000 },
  { month: 'May', revenue: 58000, expenses: 32000, profit: 26000 },
  { month: 'Jun', revenue: 72000, expenses: 38000, profit: 34000 },
  { month: 'Jul', revenue: 68000, expenses: 36000, profit: 32000 },
  { month: 'Aug', revenue: 85000, expenses: 42000, profit: 43000 },
  { month: 'Sep', revenue: 91000, expenses: 45000, profit: 46000 },
  { month: 'Oct', revenue: 87000, expenses: 43000, profit: 44000 },
  { month: 'Nov', revenue: 104000, expenses: 51000, profit: 53000 },
  { month: 'Dec', revenue: 118000, expenses: 57000, profit: 61000 },
];

// Wallet balance sparkline
export const balanceHistory = [
  { day: '1', amount: 48200 },
  { day: '3', amount: 51400 },
  { day: '5', amount: 49800 },
  { day: '7', amount: 55600 },
  { day: '9', amount: 52100 },
  { day: '11', amount: 60300 },
  { day: '13', amount: 58900 },
  { day: '15', amount: 63400 },
  { day: '17', amount: 67200 },
  { day: '19', amount: 64800 },
  { day: '21', amount: 71500 },
  { day: '23', amount: 69200 },
  { day: '25', amount: 74600 },
  { day: '27', amount: 78300 },
  { day: '29', amount: 76100 },
  { day: '31', amount: 82540 },
];

// Currency breakdown pie
export const currencyData = [
  { name: 'USD', value: 42, color: '#8B5CF6' },
  { name: 'EUR', value: 28, color: '#A78BFA' },
  { name: 'GBP', value: 18, color: '#F472B6' },
  { name: 'Other', value: 12, color: '#22D3EE' },
];

// Recent transactions
export const transactions = [
  { id: 'TXN-8821', name: 'Stripe Inc.', type: 'Payment received', amount: +12400, currency: 'USD', time: '2 min ago', avatar: 'S', color: '#8B5CF6', status: 'completed' },
  { id: 'TXN-8820', name: 'AWS Services', type: 'Subscription', amount: -2340, currency: 'USD', time: '18 min ago', avatar: 'A', color: '#F59E0B', status: 'completed' },
  { id: 'TXN-8819', name: 'Figma Pro', type: 'Subscription', amount: -540, currency: 'USD', time: '1 hr ago', avatar: 'F', color: '#F472B6', status: 'completed' },
  { id: 'TXN-8818', name: 'Client — Apex Ltd', type: 'Wire transfer', amount: +38000, currency: 'USD', time: '3 hr ago', avatar: 'C', color: '#34D399', status: 'completed' },
  { id: 'TXN-8817', name: 'Vercel', type: 'Infrastructure', amount: -890, currency: 'USD', time: '5 hr ago', avatar: 'V', color: '#22D3EE', status: 'completed' },
  { id: 'TXN-8816', name: 'Payroll — Nov', type: 'Bulk transfer', amount: -24600, currency: 'USD', time: '1 day ago', avatar: 'P', color: '#818CF8', status: 'completed' },
  { id: 'TXN-8815', name: 'Google Workspace', type: 'Subscription', amount: -340, currency: 'USD', time: '1 day ago', avatar: 'G', color: '#FBBF24', status: 'pending' },
  { id: 'TXN-8814', name: 'Client — NordTech', type: 'Invoice payment', amount: +17500, currency: 'EUR', time: '2 days ago', avatar: 'N', color: '#A78BFA', status: 'completed' },
];

// Cards data
export const cards = [
  { id: 1, label: 'Business Black', number: '**** **** **** 4821', balance: 82540.00, currency: 'USD', type: 'Visa', expires: '09/27', color: 'linear-gradient(135deg,#4C1D95,#7C3AED,#8B5CF6)', glow: '#7C3AED' },
  { id: 2, label: 'Euro Reserve', number: '**** **** **** 7203', balance: 34280.50, currency: 'EUR', type: 'Mastercard', expires: '12/26', color: 'linear-gradient(135deg,#0F172A,#1E293B,#334155)', glow: '#475569' },
  { id: 3, label: 'GBP Operating', number: '**** **** **** 9115', balance: 18920.75, currency: 'GBP', type: 'Visa', expires: '03/28', color: 'linear-gradient(135deg,#831843,#BE185D,#F472B6)', glow: '#F472B6' },
];

// Analytics KPIs
export const kpis = [
  { label: 'Total Balance', value: 135741.25, prev: 121340.00, prefix: '$', suffix: '', decimals: 2, color: '#8B5CF6', icon: '💰' },
  { label: 'Monthly Revenue', value: 118000, prev: 104000, prefix: '$', suffix: '', decimals: 0, color: '#34D399', icon: '📈' },
  { label: 'Transactions', value: 2847, prev: 2601, prefix: '', suffix: '', decimals: 0, color: '#22D3EE', icon: '🔄' },
  { label: 'Active Users', value: 50428, prev: 47200, prefix: '', suffix: '', decimals: 0, color: '#F472B6', icon: '👥' },
];

// Live ticker data
export const liveTickers = [
  { symbol: 'BTC/USD', price: 67420.50, change: +2.34 },
  { symbol: 'ETH/USD', price: 3841.20, change: +1.87 },
  { symbol: 'EUR/USD', price: 1.0842, change: -0.12 },
  { symbol: 'GBP/USD', price: 1.2634, change: +0.08 },
  { symbol: 'AAPL',    price: 189.46, change: +0.56 },
  { symbol: 'TSLA',    price: 248.72, change: -1.23 },
];

// Weekly spending breakdown
export const spendingData = [
  { category: 'Infrastructure', amount: 8420, color: '#8B5CF6', icon: '☁' },
  { category: 'Payroll',        amount: 24600, color: '#F472B6', icon: '👥' },
  { category: 'Marketing',      amount: 5800, color: '#22D3EE', icon: '📣' },
  { category: 'Software',       amount: 3120, color: '#34D399', icon: '💾' },
  { category: 'Operations',     amount: 4200, color: '#FBBF24', icon: '⚙' },
];
