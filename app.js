function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const {
  useState,
  useEffect,
  useMemo,
  useRef
} = React;
const makeIcon = inner => function Icon({
  className = ''
}) {
  return React.createElement("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    width: "24",
    height: "24",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    className: className,
    "aria-hidden": "true",
    dangerouslySetInnerHTML: {
      __html: inner
    }
  });
};
const Sun = makeIcon("<circle cx=\"12\" cy=\"12\" r=\"4\"></circle><path d=\"M12 2v2\"></path><path d=\"M12 20v2\"></path><path d=\"m4.93 4.93 1.41 1.41\"></path><path d=\"m17.66 17.66 1.41 1.41\"></path><path d=\"M2 12h2\"></path><path d=\"M20 12h2\"></path><path d=\"m6.34 17.66-1.41 1.41\"></path><path d=\"m19.07 4.93-1.41 1.41\"></path>");
const Moon = makeIcon("<path d=\"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z\"></path>");
const Wallet = makeIcon("<path d=\"M21 12V7H5a2 2 0 0 1 0-4h14v4\"></path><path d=\"M3 5v14a2 2 0 0 0 2 2h16v-5\"></path><path d=\"M18 12a2 2 0 0 0 0 4h4v-4Z\"></path>");
const ChevronLeft = makeIcon("<path d=\"m15 18-6-6 6-6\"></path>");
const ChevronRight = makeIcon("<path d=\"m9 18 6-6-6-6\"></path>");
const Settings = makeIcon("<path d=\"M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z\"></path><circle cx=\"12\" cy=\"12\" r=\"3\"></circle>");
const Database = makeIcon("<ellipse cx=\"12\" cy=\"5\" rx=\"9\" ry=\"3\"></ellipse><path d=\"M3 5V19A9 3 0 0 0 21 19V5\"></path><path d=\"M3 12A9 3 0 0 0 21 12\"></path>");
const X = makeIcon("<path d=\"M18 6 6 18\"></path><path d=\"m6 6 12 12\"></path>");
const Plus = makeIcon("<path d=\"M5 12h14\"></path><path d=\"M12 5v14\"></path>");
const Trash2 = makeIcon("<path d=\"M3 6h18\"></path><path d=\"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6\"></path><path d=\"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2\"></path><line x1=\"10\" x2=\"10\" y1=\"11\" y2=\"17\"></line><line x1=\"14\" x2=\"14\" y1=\"11\" y2=\"17\"></line>");
const PiggyBank = makeIcon("<path d=\"M19 5c-1.5 0-2.8 1.4-3 2-3.5-1.5-11-.3-11 5 0 1.8 0 3 2 4.5V20h4v-2h3v2h4v-4c1-.5 1.7-1 2-2h2v-4h-2c0-1-.5-1.5-1-2h0V5z\"></path><path d=\"M2 9v1c0 1.1.9 2 2 2h1\"></path><path d=\"M16 11h0\"></path>");
const CalendarDays = makeIcon("<rect width=\"18\" height=\"18\" x=\"3\" y=\"4\" rx=\"2\" ry=\"2\"></rect><line x1=\"16\" x2=\"16\" y1=\"2\" y2=\"6\"></line><line x1=\"8\" x2=\"8\" y1=\"2\" y2=\"6\"></line><line x1=\"3\" x2=\"21\" y1=\"10\" y2=\"10\"></line><path d=\"M8 14h.01\"></path><path d=\"M12 14h.01\"></path><path d=\"M16 14h.01\"></path><path d=\"M8 18h.01\"></path><path d=\"M12 18h.01\"></path><path d=\"M16 18h.01\"></path>");
const Sparkles = makeIcon("<path d=\"m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z\"></path><path d=\"M5 3v4\"></path><path d=\"M19 17v4\"></path><path d=\"M3 5h4\"></path><path d=\"M17 19h4\"></path>");
const Receipt = makeIcon("<path d=\"M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1-2-1Z\"></path><path d=\"M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8\"></path><path d=\"M12 17V7\"></path>");
const Copy = makeIcon("<rect width=\"14\" height=\"14\" x=\"8\" y=\"8\" rx=\"2\" ry=\"2\"></rect><path d=\"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2\"></path>");
const Upload = makeIcon("<path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\"></path><polyline points=\"17 8 12 3 7 8\"></polyline><line x1=\"12\" x2=\"12\" y1=\"3\" y2=\"15\"></line>");
const TrendingUp = makeIcon("<polyline points=\"22 7 13.5 15.5 8.5 10.5 2 17\"></polyline><polyline points=\"16 7 22 7 22 13\"></polyline>");
const TrendingDown = makeIcon("<polyline points=\"22 17 13.5 8.5 8.5 13.5 2 7\"></polyline><polyline points=\"16 17 22 17 22 11\"></polyline>");
const Coins = makeIcon("<circle cx=\"8\" cy=\"8\" r=\"6\"></circle><path d=\"M18.09 10.37A6 6 0 1 1 10.34 18\"></path><path d=\"M7 6h1v4\"></path><path d=\"m16.71 13.88.7.71-2.82 2.82\"></path>");
const Pencil = makeIcon("<path d=\"M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z\"></path><path d=\"m15 5 4 4\"></path>");
const RotateCcw = makeIcon("<path d=\"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8\"></path><path d=\"M3 3v5h5\"></path>");
const Info = makeIcon("<circle cx=\"12\" cy=\"12\" r=\"10\"></circle><path d=\"M12 16v-4\"></path><path d=\"M12 8h.01\"></path>");
const BarChart3 = makeIcon("<path d=\"M3 3v18h18\"></path><path d=\"M18 17V9\"></path><path d=\"M13 17V5\"></path><path d=\"M8 17v-3\"></path>");
const RefreshCw = makeIcon("<path d=\"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8\"></path><path d=\"M21 3v5h-5\"></path><path d=\"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16\"></path><path d=\"M8 16H3v5\"></path>");
const SkipForward = makeIcon("<polygon points=\"5 4 15 12 5 20 5 4\"></polygon><line x1=\"19\" x2=\"19\" y1=\"5\" y2=\"19\"></line>");
const Trophy = makeIcon("<path d=\"M6 9H4.5a2.5 2.5 0 0 1 0-5H6\"></path><path d=\"M18 9h1.5a2.5 2.5 0 0 0 0-5H18\"></path><path d=\"M4 22h16\"></path><path d=\"M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22\"></path><path d=\"M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22\"></path><path d=\"M18 2H6v7a6 6 0 0 0 12 0V2Z\"></path>");
const CheckCircle2 = makeIcon("<path d=\"M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z\"></path><path d=\"m9 12 2 2 4-4\"></path>");
const Home = makeIcon("<path d=\"m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z\"></path><polyline points=\"9 22 9 12 15 12 15 22\"></polyline>");
const SquarePen = makeIcon("<path d=\"M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7\"></path><path d=\"M18.375 2.625a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4Z\"></path>");
const Zap = makeIcon("<polygon points=\"13 2 3 14 12 14 11 22 21 10 12 10 13 2\"></polygon>");
const STORAGE_KEY = 'paycycle-wallet-v1';
const MAX_AMOUNT = 999999999;
const WEEK = ['日', '月', '火', '水', '木', '金', '土'];
const FIXED_TAGS = ['家賃', '光熱費', '通信費', 'サブスク', '保険', 'ローン', '交通費', '習い事'];
const EXPENSE_CATEGORIES = [{
  id: 'food',
  label: '食費・コンビニ',
  color: 'bg-orange-500'
}, {
  id: 'dining',
  label: '外食・カフェ',
  color: 'bg-amber-500'
}, {
  id: 'daily',
  label: '日用品・買い物',
  color: 'bg-blue-500'
}, {
  id: 'entertainment',
  label: '交際費・娯楽',
  color: 'bg-purple-500'
}, {
  id: 'transport',
  label: '交通費・移動',
  color: 'bg-teal-500'
}, {
  id: 'other',
  label: 'その他・特別費',
  color: 'bg-slate-500'
}];
const FIXED_CATEGORY = {
  id: 'fixed',
  label: '固定費合計',
  color: 'bg-indigo-500'
};
const LEGACY_EXPENSE_CATS = {
  食費: 'food',
  日用品: 'daily',
  衣服: 'daily',
  交通: 'transport',
  交際: 'entertainment',
  趣味: 'entertainment'
};
const resolveExpenseCat = c => EXPENSE_CATEGORIES.some(x => x.id === c) ? c : LEGACY_EXPENSE_CATS[c] || 'other';
const getExpenseCat = c => EXPENSE_CATEGORIES.find(x => x.id === resolveExpenseCat(c));
const INCOME_CATS = ['臨時収入', '副業', 'お小遣い', '返金', 'ポイント', 'その他'];
const QUICK_AMOUNTS = [100, 500, 1000, 5000, 10000];
const DEFAULT_DATA = {
  isDark: false,
  budgetMode: 'redistribute',
  payday: 25,
  paydayHolidayRule: 'before',
  defaultSalary: 250000,
  defaultPresave: 30000,
  confirmedSavings: 0,
  fixedCosts: [{
    id: 'fc-rent',
    name: '家賃',
    amount: 75000,
    enabled: true
  }, {
    id: 'fc-phone',
    name: '通信費',
    amount: 5000,
    enabled: true
  }, {
    id: 'fc-sub',
    name: 'サブスク',
    amount: 1500,
    enabled: true
  }],
  cycles: {},
  entries: {},
  closedCycles: {}
};
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
const parseNum = s => {
  const n = parseInt(String(s).replace(/[^0-9]/g, ''), 10);
  if (isNaN(n)) return 0;
  return Math.min(n, MAX_AMOUNT);
};
const yen = n => `${n < 0 ? '-' : ''}¥${Math.abs(Math.round(n)).toLocaleString('ja-JP')}`;
const compact = n => {
  if (n >= 10000) {
    const v = (n / 10000).toFixed(n >= 100000 ? 0 : 1).replace(/\.0$/, '');
    return `${v}万`;
  }
  return n.toLocaleString('ja-JP');
};
const pad = n => String(n).padStart(2, '0');
const toKey = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const fromKey = k => {
  const [y, m, d] = k.split('-').map(Number);
  return new Date(y, m - 1, d);
};
const stripTime = d => new Date(d.getFullYear(), d.getMonth(), d.getDate());
const addDays = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
const diffDays = (a, b) => Math.round((stripTime(a) - stripTime(b)) / 86400000);
const paydayOf = (y, m, payday) => payday === 99 ? new Date(y, m + 1, 0) : new Date(y, m, payday);
const mdw = d => `${d.getMonth() + 1}/${d.getDate()}（${WEEK[d.getDay()]}）`;
const nthMonday = (y, m, n) => 1 + (8 - new Date(y, m, 1).getDay()) % 7 + (n - 1) * 7;
const isBaseHoliday = d => {
  const y = d.getFullYear();
  const m = d.getMonth() + 1;
  const day = d.getDate();
  const a = y - 1980;
  if (m === 1) return day === 1 || day === nthMonday(y, 0, 2);
  if (m === 2) return day === 11 || day === 23 && y >= 2020;
  if (m === 3) return day === Math.floor(20.8431 + 0.242194 * a - Math.floor(a / 4));
  if (m === 4) return day === 29;
  if (m === 5) return day >= 3 && day <= 5;
  if (m === 7) return day === nthMonday(y, 6, 3);
  if (m === 8) return day === 11 && y >= 2016;
  if (m === 9) return day === nthMonday(y, 8, 3) || day === Math.floor(23.2488 + 0.242194 * a - Math.floor(a / 4));
  if (m === 10) return day === nthMonday(y, 9, 2);
  if (m === 11) return day === 3 || day === 23;
  if (m === 12) return day === 23 && y >= 1989 && y <= 2018;
  return false;
};
const isJapaneseHoliday = date => {
  const d = stripTime(date);
  if (isBaseHoliday(d)) return true;
  for (let p = addDays(d, -1); isBaseHoliday(p); p = addDays(p, -1)) {
    if (p.getDay() === 0) return true;
  }
  return d.getDay() !== 0 && isBaseHoliday(addDays(d, -1)) && isBaseHoliday(addDays(d, 1));
};
const isBusinessDay = date => date.getDay() !== 0 && date.getDay() !== 6 && !isJapaneseHoliday(date);
const getActualPayday = (year, month, basePayday, rule) => {
  let d = paydayOf(year, month, basePayday);
  if (rule === 'none') return d;
  const step = rule === 'after' ? 1 : -1;
  while (!isBusinessDay(d)) d = addDays(d, step);
  return d;
};
const getCycle = (base, payday, offset, rule) => {
  const y = base.getFullYear();
  let sm = base.getMonth() + 1;
  while (getActualPayday(y, sm, payday, rule) > base) sm -= 1;
  const start = getActualPayday(y, sm + offset, payday, rule);
  const end = addDays(getActualPayday(y, sm + offset + 1, payday, rule), -1);
  const nominal = paydayOf(y, sm + offset, payday);
  return {
    start,
    end,
    nominal,
    key: toKey(nominal),
    days: diffDays(end, start) + 1
  };
};
const normalizeData = raw => {
  const src = raw && typeof raw === 'object' && !Array.isArray(raw) ? raw : {};
  const num = (v, d) => typeof v === 'number' && isFinite(v) ? v : d;
  const payday = Number(src.payday);
  const validPayday = Number.isInteger(payday) && payday >= 1 && payday <= 28 || payday === 99 ? payday : 25;
  const fixedCosts = Array.isArray(src.fixedCosts) ? src.fixedCosts.filter(f => f && typeof f === 'object').map(f => ({
    id: String(f.id || uid()),
    name: String(f.name || '固定費'),
    amount: Math.min(MAX_AMOUNT, Math.max(0, Math.round(num(Number(f.amount), 0)))),
    enabled: f.enabled !== false
  })) : DEFAULT_DATA.fixedCosts.map(f => ({
    ...f
  }));
  const cycles = {};
  if (src.cycles && typeof src.cycles === 'object') {
    Object.entries(src.cycles).forEach(([k, v]) => {
      if (v && typeof v === 'object') {
        const c = {};
        if (typeof v.salary === 'number' && isFinite(v.salary)) c.salary = Math.max(0, Math.round(v.salary));
        if (typeof v.presave === 'number' && isFinite(v.presave)) c.presave = Math.max(0, Math.round(v.presave));
        cycles[k] = c;
      }
    });
  }
  const entries = {};
  if (src.entries && typeof src.entries === 'object') {
    Object.entries(src.entries).forEach(([k, list]) => {
      if (Array.isArray(list) && /^\d{4}-\d{2}-\d{2}$/.test(k)) {
        const clean = list.filter(e => e && typeof e === 'object' && Number(e.amount) > 0).map(e => ({
          id: String(e.id || uid()),
          type: e.type === 'income' ? 'income' : 'expense',
          amount: Math.min(MAX_AMOUNT, Math.round(Number(e.amount))),
          category: e.type === 'income' ? String(e.category || '') : resolveExpenseCat(e.category),
          memo: String(e.memo || '')
        }));
        if (clean.length) entries[k] = clean;
      }
    });
  }
  const closedCycles = {};
  if (src.closedCycles && typeof src.closedCycles === 'object') {
    Object.entries(src.closedCycles).forEach(([k, v]) => {
      if (v && typeof v === 'object' && typeof v.savedAmount === 'number' && isFinite(v.savedAmount)) {
        closedCycles[k] = {
          savedAmount: Math.round(v.savedAmount),
          closedAt: String(v.closedAt || '')
        };
      }
    });
  }
  return {
    closedCycles,
    isDark: typeof src.isDark === 'boolean' ? src.isDark : true,
    budgetMode: src.budgetMode === 'rollover' ? 'rollover' : 'redistribute',
    payday: validPayday,
    paydayHolidayRule: ['before', 'after', 'none'].includes(src.paydayHolidayRule) ? src.paydayHolidayRule : 'before',
    defaultSalary: Math.max(0, Math.round(num(src.defaultSalary, DEFAULT_DATA.defaultSalary))),
    defaultPresave: Math.max(0, Math.round(num(src.defaultPresave, DEFAULT_DATA.defaultPresave))),
    confirmedSavings: Math.round(num(src.confirmedSavings, 0)),
    fixedCosts,
    cycles,
    entries
  };
};
const loadInitial = () => {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) return normalizeData(JSON.parse(raw));
  } catch (e) {
    return normalizeData(DEFAULT_DATA);
  }
  return normalizeData(DEFAULT_DATA);
};
const checkStorage = () => {
  try {
    const k = '__pcw_test__';
    window.localStorage.setItem(k, '1');
    window.localStorage.removeItem(k);
    return true;
  } catch (e) {
    return false;
  }
};
const LIGHT_THEME = {
  page: 'bg-slate-100 text-slate-800',
  shell: 'bg-slate-50',
  header: 'bg-white border-slate-200',
  card: 'bg-white border-slate-200',
  soft: 'bg-slate-50 border-slate-200',
  text: 'text-slate-800',
  sub: 'text-slate-600',
  muted: 'text-slate-500',
  border: 'border-slate-200',
  input: 'bg-white border-slate-300 text-slate-800',
  modal: 'bg-white border-slate-200 text-slate-800',
  iconBtn: 'bg-white hover:bg-slate-50 text-slate-600 border-slate-200',
  chip: 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50',
  chipOn: 'bg-emerald-600 text-white border-emerald-600',
  ringOffset: 'ring-offset-white',
  expText: 'text-rose-600',
  incText: 'text-emerald-700',
  sparkle: 'text-emerald-500',
  sun: 'text-rose-500',
  sat: 'text-sky-600',
  budgetCard: 'bg-white border-slate-200',
  budgetText: 'text-slate-900',
  savingText: 'text-emerald-600',
  status: {
    nospend: 'bg-emerald-50 border-emerald-200 text-emerald-900',
    within: 'bg-blue-50 border-blue-200 text-blue-900',
    over: 'bg-rose-50 border-rose-200 text-rose-900',
    future: 'bg-white border-slate-200 text-slate-700'
  },
  legend: {
    nospend: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    within: 'bg-blue-50 text-blue-700 border-blue-200',
    over: 'bg-rose-50 text-rose-700 border-rose-200'
  }
};
const getTheme = () => LIGHT_THEME;
function Modal({
  t,
  title,
  icon,
  onClose,
  children
}) {
  return React.createElement("div", {
    className: "fixed inset-0 z-50 flex items-end justify-center sm:items-center",
    style: {
      backgroundColor: 'rgba(15, 23, 42, 0.35)'
    },
    onClick: onClose
  }, React.createElement("div", {
    className: `w-full max-w-md rounded-t-3xl sm:rounded-3xl border shadow-2xl flex flex-col ${t.modal}`,
    style: {
      maxHeight: '90vh'
    },
    onClick: e => e.stopPropagation()
  }, React.createElement("div", {
    className: `flex items-center justify-between px-5 py-4 border-b ${t.border}`
  }, React.createElement("div", {
    className: "flex items-center gap-2 font-bold text-lg"
  }, icon, React.createElement("span", null, title)), React.createElement("button", {
    onClick: onClose,
    className: `p-2 rounded-full border ${t.iconBtn}`,
    "aria-label": "\u9589\u3058\u308B"
  }, React.createElement(X, {
    className: "w-4 h-4"
  }))), React.createElement("div", {
    className: "overflow-y-auto px-5 py-4"
  }, children)));
}
function AmountInput({
  t,
  value,
  onChange,
  placeholder,
  big
}) {
  return React.createElement("div", {
    className: `flex items-center rounded-xl border px-3 ${t.input}`
  }, React.createElement("span", {
    className: `${t.muted} ${big ? 'text-xl font-bold' : ''}`
  }, "\xA5"), React.createElement("input", {
    type: "text",
    inputMode: "numeric",
    value: value ? value.toLocaleString('ja-JP') : '',
    onChange: e => onChange(parseNum(e.target.value)),
    placeholder: placeholder || '0',
    className: `w-full bg-transparent outline-none px-2 ${big ? 'py-3 text-2xl font-bold' : 'py-2 text-base'}`
  }));
}
function Toggle({
  on,
  onClick
}) {
  return React.createElement("button", {
    onClick: onClick,
    className: `relative w-11 h-6 rounded-full transition-colors flex-shrink-0 ${on ? 'bg-emerald-500' : 'bg-slate-500'}`,
    "aria-label": on ? '有効' : '無効'
  }, React.createElement("span", {
    className: `absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform ${on ? 'translate-x-5' : 'translate-x-0'}`
  }));
}
function FixedCostModal({
  t,
  fixedCosts,
  onChange,
  onClose
}) {
  const [name, setName] = useState('');
  const [amount, setAmount] = useState(0);
  const total = fixedCosts.filter(f => f.enabled).reduce((s, f) => s + f.amount, 0);
  const canAdd = name.trim().length > 0 && amount > 0;
  const updateItem = (id, patch) => onChange(fixedCosts.map(f => f.id === id ? {
    ...f,
    ...patch
  } : f));
  const removeItem = id => onChange(fixedCosts.filter(f => f.id !== id));
  const addItem = () => {
    if (!canAdd) return;
    onChange([...fixedCosts, {
      id: uid(),
      name: name.trim(),
      amount,
      enabled: true
    }]);
    setName('');
    setAmount(0);
  };
  return React.createElement(Modal, {
    t: t,
    title: "\u56FA\u5B9A\u8CBB\u7BA1\u7406",
    icon: React.createElement(Receipt, {
      className: "w-5 h-5 text-slate-500"
    }),
    onClose: onClose
  }, React.createElement("div", {
    className: "rounded-2xl p-4 mb-4 border bg-slate-50 border-slate-200 text-slate-900"
  }, React.createElement("div", {
    className: "text-xs opacity-80"
  }, "\u6709\u52B9\u306A\u56FA\u5B9A\u8CBB\u306E\u5408\u8A08\uFF08\u6BCE\u6708\u7D66\u6599\u304B\u3089\u81EA\u52D5\u5DEE\u3057\u5F15\u304D\uFF09"), React.createElement("div", {
    className: "text-3xl font-extrabold mt-1"
  }, yen(total)), React.createElement("div", {
    className: "text-xs opacity-80 mt-1"
  }, fixedCosts.filter(f => f.enabled).length, "\u4EF6 ON / \u5168", fixedCosts.length, "\u4EF6")), React.createElement("div", {
    className: "space-y-3 mb-6"
  }, fixedCosts.length === 0 && React.createElement("div", {
    className: `text-sm text-center py-6 rounded-xl border border-dashed ${t.border} ${t.muted}`
  }, "\u56FA\u5B9A\u8CBB\u304C\u767B\u9332\u3055\u308C\u3066\u3044\u307E\u305B\u3093"), fixedCosts.map(f => React.createElement("div", {
    key: f.id,
    className: `rounded-xl border p-3 ${t.soft} ${f.enabled ? '' : 'opacity-50'}`
  }, React.createElement("div", {
    className: "flex items-center gap-2 mb-2"
  }, React.createElement(Toggle, {
    on: f.enabled,
    onClick: () => updateItem(f.id, {
      enabled: !f.enabled
    })
  }), React.createElement("input", {
    type: "text",
    value: f.name,
    onChange: e => updateItem(f.id, {
      name: e.target.value
    }),
    className: `flex-1 min-w-0 rounded-lg border px-2 py-1.5 text-sm font-semibold outline-none ${t.input}`
  }), React.createElement("button", {
    onClick: () => removeItem(f.id),
    className: "p-2 rounded-lg text-rose-500 hover:bg-rose-500 hover:text-white transition-colors",
    "aria-label": "\u524A\u9664"
  }, React.createElement(Trash2, {
    className: "w-4 h-4"
  }))), React.createElement(AmountInput, {
    t: t,
    value: f.amount,
    onChange: v => updateItem(f.id, {
      amount: v
    })
  })))), React.createElement("div", {
    className: `rounded-2xl border p-4 ${t.soft}`
  }, React.createElement("div", {
    className: "font-bold mb-3 flex items-center gap-2"
  }, React.createElement(Plus, {
    className: "w-4 h-4"
  }), "\u56FA\u5B9A\u8CBB\u3092\u8FFD\u52A0"), React.createElement("div", {
    className: "flex flex-wrap gap-2 mb-3"
  }, FIXED_TAGS.map(tag => React.createElement("button", {
    key: tag,
    onClick: () => setName(tag),
    className: `px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors ${name === tag ? t.chipOn : t.chip}`
  }, tag))), React.createElement("input", {
    type: "text",
    value: name,
    onChange: e => setName(e.target.value),
    placeholder: "\u9805\u76EE\u540D\uFF08\u4F8B\uFF1A\u5BB6\u8CC3\uFF09",
    className: `w-full rounded-xl border px-3 py-2 mb-2 outline-none ${t.input}`
  }), React.createElement(AmountInput, {
    t: t,
    value: amount,
    onChange: setAmount,
    placeholder: "\u91D1\u984D"
  }), React.createElement("button", {
    onClick: addItem,
    disabled: !canAdd,
    className: `w-full mt-3 py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-colors ${canAdd ? 'bg-emerald-600 hover:bg-emerald-500 text-white' : 'bg-slate-200 text-slate-400 cursor-not-allowed'}`
  }, React.createElement(Plus, {
    className: "w-4 h-4"
  }), "\u8FFD\u52A0\u3059\u308B")));
}
function IncomeModal({
  t,
  cycleLabel,
  salary,
  presave,
  fixedTotal,
  onSave,
  onClose
}) {
  const [s, setS] = useState(salary);
  const [p, setP] = useState(presave);
  const [setDefault, setSetDefault] = useState(true);
  const available = s - fixedTotal - p;
  return React.createElement(Modal, {
    t: t,
    title: "\u7D66\u6599\u30FB\u5148\u53D6\u308A\u8CAF\u91D1",
    icon: React.createElement(Coins, {
      className: "w-5 h-5 text-amber-500"
    }),
    onClose: onClose
  }, React.createElement("div", {
    className: `text-xs mb-4 ${t.muted}`
  }, "\u5BFE\u8C61\u30B5\u30A4\u30AF\u30EB\uFF1A", cycleLabel), React.createElement("label", {
    className: `block text-sm font-semibold mb-1 ${t.sub}`
  }, "\u7D66\u6599\u984D\uFF08\u624B\u53D6\u308A\uFF09"), React.createElement(AmountInput, {
    t: t,
    value: s,
    onChange: setS,
    big: true
  }), React.createElement("label", {
    className: `block text-sm font-semibold mt-4 mb-1 ${t.sub}`
  }, "\u4ECA\u6708\u306E\u5148\u53D6\u308A\u8CAF\u91D1\u984D"), React.createElement(AmountInput, {
    t: t,
    value: p,
    onChange: setP,
    big: true
  }), React.createElement("div", {
    className: "flex flex-wrap gap-2 mt-2"
  }, [10000, 20000, 30000, 50000].map(v => React.createElement("button", {
    key: v,
    onClick: () => setP(v),
    className: `px-3 py-1.5 rounded-full text-xs font-semibold border ${t.chip}`
  }, yen(v))), React.createElement("button", {
    onClick: () => setP(0),
    className: `px-3 py-1.5 rounded-full text-xs font-semibold border ${t.chip}`
  }, "\u306A\u3057")), React.createElement("div", {
    className: `rounded-xl border p-3 mt-4 text-sm space-y-1 ${t.soft}`
  }, React.createElement("div", {
    className: "flex justify-between"
  }, React.createElement("span", {
    className: t.muted
  }, "\u7D66\u6599"), React.createElement("span", null, yen(s))), React.createElement("div", {
    className: "flex justify-between"
  }, React.createElement("span", {
    className: t.muted
  }, "\u2212 \u56FA\u5B9A\u8CBB\u5408\u8A08"), React.createElement("span", null, yen(fixedTotal))), React.createElement("div", {
    className: "flex justify-between"
  }, React.createElement("span", {
    className: t.muted
  }, "\u2212 \u5148\u53D6\u308A\u8CAF\u91D1"), React.createElement("span", null, yen(p))), React.createElement("div", {
    className: `flex justify-between font-bold pt-1 border-t ${t.border}`
  }, React.createElement("span", null, "\u81EA\u7531\u306B\u4F7F\u3048\u308B\u984D"), React.createElement("span", {
    className: available < 0 ? 'text-rose-500' : ''
  }, yen(available)))), React.createElement("label", {
    className: "flex items-center gap-2 mt-4 text-sm cursor-pointer select-none"
  }, React.createElement("input", {
    type: "checkbox",
    checked: setDefault,
    onChange: e => setSetDefault(e.target.checked),
    className: "w-4 h-4"
  }), React.createElement("span", {
    className: t.sub
  }, "\u672A\u5165\u529B\u306E\u30B5\u30A4\u30AF\u30EB\u306E\u521D\u671F\u5024\u3068\u3057\u3066\u3082\u4F7F\u3046")), React.createElement("button", {
    onClick: () => {
      onSave({
        salary: s,
        presave: p,
        setDefault
      });
      onClose();
    },
    className: "w-full mt-4 py-3 rounded-xl font-bold bg-emerald-600 hover:bg-emerald-500 text-white"
  }, "\u4FDD\u5B58\u3059\u308B"));
}
function SettingsModal({
  t,
  payday,
  rule,
  today,
  onChange,
  onRuleChange,
  onClose
}) {
  const options = [...Array.from({
    length: 28
  }, (_, i) => i + 1), 99];
  const preview = getCycle(today, payday, 0, rule);
  return React.createElement(Modal, {
    t: t,
    title: "\u7D66\u6599\u65E5\u306E\u8A2D\u5B9A",
    icon: React.createElement(Settings, {
      className: "w-5 h-5 text-sky-500"
    }),
    onClose: onClose
  }, React.createElement("div", {
    className: `text-sm mb-3 ${t.sub}`
  }, "\u7D66\u6599\u65E5\u3092\u521D\u65E5\u3068\u3057\u3001\u7FCC\u6708\u306E\u7D66\u6599\u65E5\u306E\u524D\u65E5\u307E\u3067\u30921\u30B5\u30A4\u30AF\u30EB\u3068\u3057\u3066\u8A08\u7B97\u3057\u307E\u3059\u3002"), React.createElement("div", {
    className: "grid grid-cols-7 gap-2 mb-4"
  }, options.map(d => React.createElement("button", {
    key: d,
    onClick: () => onChange(d),
    className: `py-2 rounded-lg text-sm font-bold border transition-colors ${d === 99 ? 'col-span-2' : ''} ${payday === d ? t.chipOn : t.chip}`
  }, d === 99 ? '末日' : d))), React.createElement("div", {
    className: `text-sm font-bold mb-2 ${t.sub}`
  }, "\u7D66\u6599\u65E5\u304C\u571F\u65E5\u795D\u306E\u3068\u304D"), React.createElement("div", {
    className: `grid grid-cols-3 gap-1 p-1 rounded-xl border mb-4 ${t.soft}`
  }, [{
    id: 'before',
    label: '前営業日'
  }, {
    id: 'after',
    label: '翌営業日'
  }, {
    id: 'none',
    label: '移動しない'
  }].map(r => React.createElement("button", {
    key: r.id,
    onClick: () => onRuleChange(r.id),
    className: `py-2 rounded-lg text-sm font-bold transition-colors ${rule === r.id ? t.chipOn : t.muted}`
  }, r.label))), React.createElement("div", {
    className: `rounded-xl border p-3 text-sm ${t.soft}`
  }, React.createElement("div", {
    className: `text-xs mb-1 ${t.muted}`
  }, "\u73FE\u5728\u306E\u30B5\u30A4\u30AF\u30EB"), React.createElement("div", {
    className: "font-bold"
  }, preview.start.getFullYear(), "/", mdw(preview.start), " \u301C ", mdw(preview.end)), React.createElement("div", {
    className: `text-xs mt-1 ${t.muted}`
  }, "\u5168", preview.days, "\u65E5\u9593", toKey(preview.start) !== preview.key && `（本来の給料日 ${mdw(preview.nominal)} から移動）`)), React.createElement("div", {
    className: `flex items-start gap-2 mt-3 text-xs ${t.muted}`
  }, React.createElement(Info, {
    className: "w-4 h-4 flex-shrink-0 mt-0.5"
  }), React.createElement("span", null, "\u7D66\u6599\u984D\u30FB\u5148\u53D6\u308A\u8CAF\u91D1\u306F\u672C\u6765\u306E\u7D66\u6599\u65E5\u306E\u65E5\u4ED8\u3054\u3068\u306B\u4FDD\u5B58\u3055\u308C\u307E\u3059\u3002\u7D66\u6599\u65E5\u3092\u5909\u66F4\u3059\u308B\u3068\u3001\u672A\u5165\u529B\u30B5\u30A4\u30AF\u30EB\u306B\u306F\u521D\u671F\u5024\u304C\u4F7F\u308F\u308C\u307E\u3059\u3002")));
}
function SavingsModal({
  t,
  confirmed,
  onChange,
  onClose
}) {
  const [amount, setAmount] = useState(0);
  const apply = mode => {
    if (mode === 'add') onChange(confirmed + amount);
    if (mode === 'sub') onChange(confirmed - amount);
    if (mode === 'set') onChange(amount);
    setAmount(0);
  };
  return React.createElement(Modal, {
    t: t,
    title: "\u78BA\u5B9A\u6E08\u307F\u8CAF\u91D1\u306E\u8ABF\u6574",
    icon: React.createElement(PiggyBank, {
      className: "w-5 h-5 text-emerald-600"
    }),
    onClose: onClose
  }, React.createElement("div", {
    className: "rounded-2xl p-4 mb-4 border bg-emerald-50 border-emerald-200 text-emerald-900"
  }, React.createElement("div", {
    className: "text-xs opacity-80"
  }, "\u73FE\u5728\u306E\u78BA\u5B9A\u6E08\u307F\u904E\u53BB\u8CAF\u91D1"), React.createElement("div", {
    className: "text-3xl font-extrabold mt-1"
  }, yen(confirmed))), React.createElement("label", {
    className: `block text-sm font-semibold mb-1 ${t.sub}`
  }, "\u91D1\u984D"), React.createElement(AmountInput, {
    t: t,
    value: amount,
    onChange: setAmount,
    big: true
  }), React.createElement("div", {
    className: "flex flex-wrap gap-2 mt-2 mb-4"
  }, [1000, 5000, 10000, 50000].map(v => React.createElement("button", {
    key: v,
    onClick: () => setAmount(a => Math.min(MAX_AMOUNT, a + v)),
    className: `px-3 py-1.5 rounded-full text-xs font-semibold border ${t.chip}`
  }, "+", v.toLocaleString('ja-JP'))), React.createElement("button", {
    onClick: () => setAmount(0),
    className: `px-3 py-1.5 rounded-full text-xs font-semibold border ${t.chip}`
  }, "\u30AF\u30EA\u30A2")), React.createElement("div", {
    className: "grid grid-cols-3 gap-2"
  }, React.createElement("button", {
    onClick: () => apply('add'),
    className: "py-3 rounded-xl font-bold bg-emerald-600 hover:bg-emerald-500 text-white text-sm"
  }, "\u52A0\u7B97"), React.createElement("button", {
    onClick: () => apply('sub'),
    className: "py-3 rounded-xl font-bold bg-rose-600 hover:bg-rose-500 text-white text-sm"
  }, "\u6E1B\u7B97"), React.createElement("button", {
    onClick: () => apply('set'),
    className: "py-3 rounded-xl font-bold bg-slate-700 hover:bg-slate-600 text-white text-sm"
  }, "\u3053\u306E\u5024\u306B\u8A2D\u5B9A")), React.createElement("div", {
    className: `flex items-start gap-2 mt-4 text-xs ${t.muted}`
  }, React.createElement(Info, {
    className: "w-4 h-4 flex-shrink-0 mt-0.5"
  }), React.createElement("span", null, "\u524D\u30B5\u30A4\u30AF\u30EB\u307E\u3067\u306B\u5B9F\u969B\u306B\u8CAF\u307E\u3063\u305F\u91D1\u984D\u3092\u3053\u3053\u306B\u8A18\u9332\u3057\u307E\u3059\u3002\u7D2F\u8A08\u8CAF\u91D1\u984D\u306B\u306F\u3001\u3053\u3053\u3067\u8A18\u9332\u3057\u305F\u984D\u3068\u300C\u4ECA\u6708\u306E\u7DE0\u3081\u300D\u3067\u78BA\u5B9A\u3057\u305F\u984D\u3060\u3051\u304C\u5165\u308A\u307E\u3059\uFF08\u7DE0\u3081\u308B\u524D\u306E\u898B\u8FBC\u307F\u306F\u5165\u308A\u307E\u305B\u3093\uFF09\u3002")));
}
function DayModal({
  t,
  date,
  onClose,
  ...rest
}) {
  return React.createElement(Modal, {
    t: t,
    title: `${date.getFullYear()}/${mdw(date)}`,
    icon: React.createElement(CalendarDays, {
      className: "w-5 h-5 text-indigo-500"
    }),
    onClose: onClose
  }, React.createElement(DayPanel, _extends({
    t: t
  }, rest)));
}
function DayPanel({
  t,
  entries,
  judgeBudget,
  isFutureDay,
  onAdd,
  onDelete
}) {
  const [type, setType] = useState('expense');
  const [amount, setAmount] = useState(0);
  const [category, setCategory] = useState('food');
  const [memo, setMemo] = useState('');
  const exp = entries.filter(e => e.type === 'expense').reduce((s, e) => s + e.amount, 0);
  const inc = entries.filter(e => e.type === 'income').reduce((s, e) => s + e.amount, 0);
  const margin = judgeBudget - exp;
  const cats = type === 'expense' ? EXPENSE_CATEGORIES : INCOME_CATS.map(c => ({
    id: c,
    label: c,
    color: 'bg-emerald-500'
  }));
  const switchType = next => {
    setType(next);
    setCategory(next === 'expense' ? 'food' : INCOME_CATS[0]);
  };
  const add = () => {
    if (amount <= 0) return;
    onAdd({
      id: uid(),
      type,
      amount,
      category,
      memo: memo.trim()
    });
    setAmount(0);
    setMemo('');
  };
  return React.createElement(React.Fragment, null, React.createElement("div", {
    className: "grid grid-cols-3 gap-2 mb-4"
  }, React.createElement("div", {
    className: `rounded-xl border p-2 text-center ${t.soft}`
  }, React.createElement("div", {
    className: `text-xs ${t.muted}`
  }, "\u652F\u51FA"), React.createElement("div", {
    className: `font-bold text-sm ${t.expText}`
  }, yen(exp))), React.createElement("div", {
    className: `rounded-xl border p-2 text-center ${t.soft}`
  }, React.createElement("div", {
    className: `text-xs ${t.muted}`
  }, "\u53CE\u5165"), React.createElement("div", {
    className: `font-bold text-sm ${t.incText}`
  }, yen(inc))), React.createElement("div", {
    className: `rounded-xl border p-2 text-center ${t.soft}`
  }, React.createElement("div", {
    className: `text-xs ${t.muted}`
  }, "1\u65E5\u4E88\u7B97"), React.createElement("div", {
    className: "font-bold text-sm"
  }, yen(judgeBudget)))), React.createElement("div", {
    className: `rounded-2xl p-4 mb-4 border ${margin >= 0 ? 'bg-emerald-50 border-emerald-200 text-emerald-900' : 'bg-rose-50 border-rose-200 text-rose-900'}`
  }, React.createElement("div", {
    className: "text-xs opacity-90 flex items-center gap-1"
  }, margin >= 0 ? React.createElement(TrendingUp, {
    className: "w-4 h-4"
  }) : React.createElement(TrendingDown, {
    className: "w-4 h-4"
  }), margin >= 0 ? '1日予算に対する残り余裕額' : '1日予算に対する超過額'), React.createElement("div", {
    className: "text-3xl font-extrabold mt-1"
  }, yen(Math.abs(margin))), React.createElement("div", {
    className: "text-xs opacity-90 mt-1"
  }, exp === 0 && !isFutureDay ? '無出費達成中！' : exp === 0 ? 'まだ支出はありません' : margin >= 0 ? '予算内でクリア' : '予算オーバーです')), React.createElement("div", {
    className: `grid grid-cols-2 gap-1 p-1 rounded-xl mb-3 border ${t.soft}`
  }, React.createElement("button", {
    onClick: () => switchType('expense'),
    className: `py-2 rounded-lg font-bold text-sm transition-colors ${type === 'expense' ? 'bg-rose-600 text-white' : t.muted}`
  }, "\u652F\u51FA\uFF08\u5909\u52D5\u8CBB\uFF09"), React.createElement("button", {
    onClick: () => switchType('income'),
    className: `py-2 rounded-lg font-bold text-sm transition-colors ${type === 'income' ? 'bg-emerald-600 text-white' : t.muted}`
  }, "\u81E8\u6642\u53CE\u5165")), React.createElement(AmountInput, {
    t: t,
    value: amount,
    onChange: setAmount,
    big: true
  }), React.createElement("div", {
    className: "grid grid-cols-6 gap-1.5 mt-2"
  }, QUICK_AMOUNTS.map(v => React.createElement("button", {
    key: v,
    onClick: () => setAmount(a => Math.min(MAX_AMOUNT, a + v)),
    className: `py-2 rounded-lg text-xs font-bold border ${t.chip}`
  }, "+", v >= 10000 ? `${v / 10000}万` : v.toLocaleString('ja-JP'))), React.createElement("button", {
    onClick: () => setAmount(0),
    className: `py-2 rounded-lg border flex items-center justify-center ${t.chip}`,
    "aria-label": "\u30AF\u30EA\u30A2"
  }, React.createElement(RotateCcw, {
    className: "w-3.5 h-3.5"
  }))), React.createElement("div", {
    className: "flex flex-wrap gap-2 mt-3"
  }, cats.map(c => React.createElement("button", {
    key: c.id,
    onClick: () => setCategory(c.id),
    className: `px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors flex items-center gap-1.5 ${category === c.id ? t.chipOn : t.chip}`
  }, React.createElement("span", {
    className: `w-2 h-2 rounded-full ${c.color}`
  }), c.label))), React.createElement("input", {
    type: "text",
    value: memo,
    onChange: e => setMemo(e.target.value),
    placeholder: "\u30E1\u30E2\uFF08\u4EFB\u610F\uFF09",
    className: `w-full rounded-xl border px-3 py-2 mt-3 outline-none ${t.input}`
  }), React.createElement("button", {
    onClick: add,
    disabled: amount <= 0,
    className: `w-full mt-3 py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-colors ${amount <= 0 ? 'bg-slate-200 text-slate-400 cursor-not-allowed' : type === 'expense' ? 'bg-rose-600 hover:bg-rose-500 text-white' : 'bg-emerald-600 hover:bg-emerald-500 text-white'}`
  }, React.createElement(Plus, {
    className: "w-4 h-4"
  }), type === 'expense' ? '支出を追加' : '収入を追加'), React.createElement("div", {
    className: "mt-5"
  }, React.createElement("div", {
    className: `text-sm font-bold mb-2 ${t.sub}`
  }, "\u3053\u306E\u65E5\u306E\u8A18\u9332\uFF08", entries.length, "\u4EF6\uFF09"), entries.length === 0 && React.createElement("div", {
    className: `text-sm text-center py-5 rounded-xl border border-dashed ${t.border} ${t.muted}`
  }, "\u8A18\u9332\u306F\u307E\u3060\u3042\u308A\u307E\u305B\u3093"), React.createElement("div", {
    className: "space-y-2"
  }, entries.map(e => React.createElement("div", {
    key: e.id,
    className: `flex items-center gap-3 rounded-xl border px-3 py-2 ${t.soft}`
  }, React.createElement("div", {
    className: `w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 text-white ${e.type === 'expense' ? 'bg-rose-600' : 'bg-emerald-600'}`
  }, e.type === 'expense' ? React.createElement(TrendingDown, {
    className: "w-4 h-4"
  }) : React.createElement(TrendingUp, {
    className: "w-4 h-4"
  })), React.createElement("div", {
    className: "flex-1 min-w-0"
  }, React.createElement("div", {
    className: "text-sm font-semibold truncate"
  }, e.type === 'expense' ? getExpenseCat(e.category).label : e.category || '収入'), e.memo && React.createElement("div", {
    className: `text-xs truncate ${t.muted}`
  }, e.memo)), React.createElement("div", {
    className: `font-bold text-sm ${e.type === 'expense' ? t.expText : t.incText}`
  }, e.type === 'expense' ? '-' : '+', yen(e.amount)), React.createElement("button", {
    onClick: () => onDelete(e.id),
    className: "p-2 rounded-lg text-rose-500 hover:bg-rose-500 hover:text-white transition-colors",
    "aria-label": "\u524A\u9664"
  }, React.createElement(Trash2, {
    className: "w-4 h-4"
  })))))));
}
function BackupModal({
  t,
  data,
  storageOk,
  onRestore,
  onClose
}) {
  const exportRef = useRef(null);
  const [importText, setImportText] = useState('');
  const [message, setMessage] = useState(null);
  const exportText = useMemo(() => JSON.stringify({
    app: 'PayCycle Wallet',
    version: 1,
    exportedAt: new Date().toISOString(),
    data
  }, null, 2), [data]);
  const handleCopy = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(exportText);
        setMessage({
          ok: true,
          text: 'バックアップをコピーしました'
        });
        return;
      }
    } catch (e) {
      setMessage(null);
    }
    try {
      const el = exportRef.current;
      el.focus();
      el.select();
      const ok = document.execCommand('copy');
      setMessage(ok ? {
        ok: true,
        text: 'バックアップをコピーしました'
      } : {
        ok: false,
        text: '自動コピーできません。テキストを長押しして手動でコピーしてください'
      });
    } catch (e) {
      setMessage({
        ok: false,
        text: '自動コピーできません。テキストを長押しして手動でコピーしてください'
      });
    }
  };
  const handleRestore = () => {
    if (!importText.trim()) {
      setMessage({
        ok: false,
        text: '復元するJSONを貼り付けてください'
      });
      return;
    }
    const result = onRestore(importText);
    setMessage({
      ok: result.ok,
      text: result.message
    });
    if (result.ok) setImportText('');
  };
  return React.createElement(Modal, {
    t: t,
    title: "\u30C7\u30FC\u30BF\u306E\u30D0\u30C3\u30AF\u30A2\u30C3\u30D7",
    icon: React.createElement(Database, {
      className: "w-5 h-5 text-violet-500"
    }),
    onClose: onClose
  }, React.createElement("div", {
    className: `rounded-xl border px-3 py-2 mb-4 text-xs font-semibold ${storageOk ? t.legend.nospend : t.legend.over}`
  }, storageOk ? '自動保存：有効（この端末のブラウザに保存されています）' : '自動保存：利用不可（ページを閉じる前に必ずバックアップをコピーしてください）'), React.createElement("div", {
    className: "font-bold mb-2 flex items-center gap-2"
  }, React.createElement(Copy, {
    className: "w-4 h-4"
  }), "\u66F8\u304D\u51FA\u3057\uFF08\u30B3\u30D4\u30FC\uFF09"), React.createElement("textarea", {
    ref: exportRef,
    readOnly: true,
    value: exportText,
    className: `w-full h-32 rounded-xl border p-3 text-xs font-mono outline-none ${t.input}`,
    onFocus: e => e.target.select()
  }), React.createElement("button", {
    onClick: handleCopy,
    className: "w-full mt-2 py-3 rounded-xl font-bold bg-slate-700 hover:bg-slate-600 text-white flex items-center justify-center gap-2"
  }, React.createElement(Copy, {
    className: "w-4 h-4"
  }), "JSON\u3092\u30B3\u30D4\u30FC"), React.createElement("div", {
    className: "font-bold mt-6 mb-2 flex items-center gap-2"
  }, React.createElement(Upload, {
    className: "w-4 h-4"
  }), "\u5FA9\u5143\uFF08\u8CBC\u308A\u4ED8\u3051\uFF09"), React.createElement("textarea", {
    value: importText,
    onChange: e => setImportText(e.target.value),
    placeholder: "\u3053\u3053\u306B\u30D0\u30C3\u30AF\u30A2\u30C3\u30D7JSON\u3092\u8CBC\u308A\u4ED8\u3051",
    className: `w-full h-32 rounded-xl border p-3 text-xs font-mono outline-none ${t.input}`
  }), React.createElement("button", {
    onClick: handleRestore,
    className: "w-full mt-2 py-3 rounded-xl font-bold bg-emerald-600 hover:bg-emerald-500 text-white flex items-center justify-center gap-2"
  }, React.createElement(Upload, {
    className: "w-4 h-4"
  }), "\u3053\u306E\u30C7\u30FC\u30BF\u3067\u5FA9\u5143\uFF08\u4E0A\u66F8\u304D\uFF09"), message && React.createElement("div", {
    className: `mt-4 rounded-xl border px-3 py-2 text-sm font-semibold ${message.ok ? t.legend.nospend : t.legend.over}`
  }, message.text));
}
function CategoryAnalysis({
  t,
  cycleEntries,
  fixedTotal,
  fixedOnCount,
  includeFixed,
  onToggleFixed
}) {
  const rows = EXPENSE_CATEGORIES.map(c => {
    const list = cycleEntries.filter(e => e.type === 'expense' && resolveExpenseCat(e.category) === c.id);
    return {
      ...c,
      count: list.length,
      amount: list.reduce((s, e) => s + e.amount, 0)
    };
  });
  if (includeFixed) rows.push({
    ...FIXED_CATEGORY,
    count: fixedOnCount,
    amount: fixedTotal
  });
  const total = rows.reduce((s, r) => s + r.amount, 0);
  const sorted = rows.filter(r => r.amount > 0).map(r => ({
    ...r,
    percent: total > 0 ? r.amount / total * 100 : 0
  })).sort((a, b) => b.amount - a.amount);
  return React.createElement("div", null, React.createElement("div", {
    className: `flex items-center justify-between gap-3 rounded-xl border px-3 py-2 mb-4 ${t.soft}`
  }, React.createElement("div", {
    className: "min-w-0"
  }, React.createElement("div", {
    className: "text-sm font-bold"
  }, includeFixed ? '固定費も含めた総支出' : '日別の支出（変動費）のみ'), React.createElement("div", {
    className: `text-xs ${t.muted}`
  }, "\u56FA\u5B9A\u8CBB\u3092\u542B\u3081\u308B")), React.createElement(Toggle, {
    on: includeFixed,
    onClick: onToggleFixed
  })), React.createElement("div", {
    className: "flex items-end justify-between mb-2"
  }, React.createElement("span", {
    className: `text-sm font-bold ${t.sub}`
  }, "\u652F\u51FA\u7DCF\u984D"), React.createElement("span", {
    className: "text-2xl font-extrabold"
  }, yen(total))), total === 0 ? React.createElement("div", {
    className: `text-sm text-center py-8 rounded-xl border border-dashed ${t.border} ${t.muted}`
  }, "\u307E\u3060\u652F\u51FA\u30C7\u30FC\u30BF\u304C\u3042\u308A\u307E\u305B\u3093") : React.createElement(React.Fragment, null, React.createElement("div", {
    className: `flex h-4 rounded-full overflow-hidden mb-4 ${t.soft}`
  }, sorted.map(r => React.createElement("div", {
    key: r.id,
    className: r.color,
    style: {
      width: `${r.percent}%`
    },
    title: `${r.label} ${r.percent.toFixed(1)}%`
  }))), React.createElement("div", {
    className: "space-y-2"
  }, sorted.map(r => React.createElement("div", {
    key: r.id,
    className: `rounded-xl border p-3 ${t.soft}`
  }, React.createElement("div", {
    className: "flex items-center justify-between gap-2 mb-2"
  }, React.createElement("div", {
    className: "flex items-center gap-2 min-w-0"
  }, React.createElement("span", {
    className: `w-3 h-3 rounded-full flex-shrink-0 ${r.color}`
  }), React.createElement("span", {
    className: "text-sm font-bold truncate"
  }, r.label), React.createElement("span", {
    className: `text-xs flex-shrink-0 ${t.muted}`
  }, r.count, "\u4EF6")), React.createElement("div", {
    className: "text-right flex-shrink-0"
  }, React.createElement("span", {
    className: "text-sm font-bold"
  }, yen(r.amount)), React.createElement("span", {
    className: `text-xs ml-2 ${t.muted}`
  }, r.percent.toFixed(1), "%"))), React.createElement("div", {
    className: `h-2 rounded-full overflow-hidden ${t.shell}`
  }, React.createElement("div", {
    className: `h-full rounded-full ${r.color}`,
    style: {
      width: `${r.percent}%`
    }
  })))))));
}
function ClosingModal({
  t,
  cycleLabel,
  statusCount,
  presave,
  remaining,
  closed,
  onCloseCycle,
  onReopen,
  onClose
}) {
  const [justClosed, setJustClosed] = useState(false);
  const surplus = Math.max(0, remaining);
  const total = closed ? closed.savedAmount : presave + surplus;
  const closedAtText = closed && closed.closedAt ? new Date(closed.closedAt).toLocaleString('ja-JP') : '';
  const changed = closed && closed.savedAmount !== presave + surplus;
  return React.createElement(Modal, {
    t: t,
    title: "\u4ECA\u6708\u306E\u7DE0\u3081\u30FB\u5B9F\u7E3E",
    icon: React.createElement(Trophy, {
      className: "w-5 h-5 text-amber-500"
    }),
    onClose: onClose
  }, React.createElement("div", {
    className: `text-xs mb-4 ${t.muted}`
  }, "\u5BFE\u8C61\u30B5\u30A4\u30AF\u30EB\uFF1A", cycleLabel), React.createElement("div", {
    className: `text-sm font-bold mb-2 ${t.sub}`
  }, "\u30AB\u30EC\u30F3\u30C0\u30FC\u9054\u6210\u72B6\u6CC1"), React.createElement("div", {
    className: "grid grid-cols-3 gap-2 mb-5"
  }, [{
    key: 'nospend',
    label: '無出費',
    value: statusCount.nospend
  }, {
    key: 'within',
    label: '予算内',
    value: statusCount.within
  }, {
    key: 'over',
    label: '予算超過',
    value: statusCount.over
  }].map(s => React.createElement("div", {
    key: s.key,
    className: `rounded-xl border p-3 text-center ${t.legend[s.key]}`
  }, React.createElement("div", {
    className: "text-xs font-bold"
  }, s.label), React.createElement("div", {
    className: "text-2xl font-extrabold"
  }, s.value, React.createElement("span", {
    className: "text-xs ml-0.5"
  }, "\u65E5"))))), React.createElement("div", {
    className: `text-sm font-bold mb-2 ${t.sub}`
  }, closed ? '今月の貯金確定結果' : '今月の貯金確定シミュレーション'), React.createElement("div", {
    className: `rounded-xl border p-3 text-sm space-y-1 mb-3 ${t.soft}`
  }, React.createElement("div", {
    className: "flex justify-between"
  }, React.createElement("span", {
    className: t.muted
  }, "\u4ECA\u6708\u306E\u5148\u53D6\u308A\u8CAF\u91D1"), React.createElement("span", {
    className: "font-semibold"
  }, yen(presave))), React.createElement("div", {
    className: "flex justify-between"
  }, React.createElement("span", {
    className: t.muted
  }, "\u4F7F\u3044\u5207\u3089\u305A\u306B\u6B8B\u3063\u305F\u4F59\u5270\u91D1"), React.createElement("span", {
    className: `font-semibold ${remaining < 0 ? 'text-rose-500' : ''}`
  }, yen(surplus), remaining < 0 && `（赤字 ${yen(remaining)}）`))), React.createElement("div", {
    className: "rounded-2xl p-4 mb-4 border bg-emerald-50 border-emerald-200 text-emerald-900"
  }, React.createElement("div", {
    className: "text-xs opacity-90"
  }, closed ? '今月貯金箱へ追加された合計額' : '今月貯金箱へ追加される合計額'), React.createElement("div", {
    className: "text-4xl font-extrabold mt-1"
  }, yen(total)), closed && React.createElement("div", {
    className: "text-xs opacity-90 mt-1"
  }, "\u7DE0\u3081\u65E5\u6642\uFF1A", closedAtText)), changed && React.createElement("div", {
    className: `rounded-xl border px-3 py-2 mb-4 text-xs font-semibold ${t.legend.over}`
  }, "\u7DE0\u3081\u305F\u5F8C\u306B\u8A18\u9332\u304C\u5909\u308F\u308A\u3001\u73FE\u5728\u306E\u8A08\u7B97\u3067\u306F ", yen(presave + surplus), " \u3067\u3059\u3002\u53CD\u6620\u3059\u308B\u306B\u306F\u7DE0\u3081\u3092\u89E3\u9664\u3057\u3066\u7DE0\u3081\u76F4\u3057\u3066\u304F\u3060\u3055\u3044\u3002"), justClosed && closed && React.createElement("div", {
    className: `rounded-xl border px-3 py-3 mb-4 text-sm font-bold flex items-center gap-2 ${t.legend.nospend}`
  }, React.createElement(Sparkles, {
    className: "w-5 h-5 flex-shrink-0"
  }), "\u304A\u3064\u304B\u308C\u3055\u307E\u3067\u3057\u305F\uFF01", yen(closed.savedAmount), " \u3092\u8CAF\u91D1\u7BB1\u3078\u79FB\u3057\u307E\u3057\u305F\u3002"), closed ? React.createElement("button", {
    onClick: () => {
      onReopen();
      setJustClosed(false);
    },
    className: `w-full py-3 rounded-xl font-bold border flex items-center justify-center gap-2 ${t.chip}`
  }, React.createElement(RotateCcw, {
    className: "w-4 h-4"
  }), "\u7DE0\u3081\u3092\u89E3\u9664\u3057\u3066\u518D\u8A08\u7B97\u3059\u308B") : React.createElement("button", {
    onClick: () => {
      onCloseCycle();
      setJustClosed(true);
    },
    className: "w-full py-3 rounded-xl font-bold bg-emerald-600 hover:bg-emerald-500 text-white flex items-center justify-center gap-2"
  }, React.createElement(Trophy, {
    className: "w-4 h-4"
  }), "\u8CAF\u91D1\u7BB1\u3078\u79FB\u3057\u3066\u4ECA\u6708\u3092\u7DE0\u3081\u308B"), React.createElement("div", {
    className: `flex items-start gap-2 mt-3 text-xs ${t.muted}`
  }, React.createElement(Info, {
    className: "w-4 h-4 flex-shrink-0 mt-0.5"
  }), React.createElement("span", null, "\u7DE0\u3081\u308B\u3068\u5408\u8A08\u984D\u304C\u78BA\u5B9A\u6E08\u307F\u8CAF\u91D1\u7D2F\u8A08\u306B\u52A0\u7B97\u3055\u308C\u307E\u3059\u3002\u89E3\u9664\u3059\u308B\u3068\u540C\u3058\u984D\u304C\u5DEE\u3057\u5F15\u304B\u308C\u3001\u672A\u7DE0\u3081\u306B\u623B\u308A\u307E\u3059\u3002")));
}
function PayCycleWallet() {
  const [data, setData] = useState(loadInitial);
  const [storageOk] = useState(checkStorage);
  const [offset, setOffset] = useState(0);
  const [now, setNow] = useState(() => new Date());
  const [modal, setModal] = useState(null);
  const [selectedDay, setSelectedDay] = useState(null);
  const [toast, setToast] = useState('');
  const [view, setView] = useState('calendar');
  const [includeFixed, setIncludeFixed] = useState(false);
  const [tab, setTab] = useState('home');
  const [inputDay, setInputDay] = useState(null);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [tab]);
  const backRef = useRef(null);
  backRef.current = () => {
    if (selectedDay) {
      setSelectedDay(null);
      return true;
    }
    if (modal) {
      setModal(null);
      return true;
    }
    if (tab !== 'home') {
      setTab('home');
      return true;
    }
    return false;
  };
  useEffect(() => {
    window.pcwHandleBack = () => backRef.current ? backRef.current() : false;
    return () => {
      delete window.pcwHandleBack;
    };
  }, []);
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 60000);
    return () => clearInterval(id);
  }, []);
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (e) {
      setToast('');
    }
  }, [data]);
  useEffect(() => {
    if (!toast) return undefined;
    const id = setTimeout(() => setToast(''), 2200);
    return () => clearTimeout(id);
  }, [toast]);
  const t = getTheme();
  const todayKey = toKey(now);
  const today = useMemo(() => fromKey(todayKey), [todayKey]);
  const cycle = useMemo(() => getCycle(today, data.payday, offset, data.paydayHolidayRule), [today, data.payday, offset, data.paydayHolidayRule]);
  const days = useMemo(() => {
    const arr = [];
    for (let i = 0; i < cycle.days; i += 1) arr.push(addDays(cycle.start, i));
    return arr;
  }, [cycle]);
  const totals = useMemo(() => {
    const map = {};
    Object.entries(data.entries).forEach(([k, list]) => {
      let exp = 0;
      let inc = 0;
      list.forEach(e => {
        if (e.type === 'income') inc += e.amount;else exp += e.amount;
      });
      map[k] = {
        exp,
        inc
      };
    });
    return map;
  }, [data.entries]);
  const cycleData = data.cycles[cycle.key] || {};
  const salary = cycleData.salary ?? data.defaultSalary;
  const presave = cycleData.presave ?? data.defaultPresave;
  const fixedTotal = data.fixedCosts.filter(f => f.enabled).reduce((s, f) => s + f.amount, 0);
  const fixedOnCount = data.fixedCosts.filter(f => f.enabled).length;
  let cycleExpense = 0;
  let cycleIncome = 0;
  days.forEach(d => {
    const v = totals[toKey(d)];
    if (v) {
      cycleExpense += v.exp;
      cycleIncome += v.inc;
    }
  });
  const cycleEntries = days.flatMap(d => data.entries[toKey(d)] || []);
  const isPastCycle = today > cycle.end;
  const isFutureCycle = today < cycle.start;
  const remainingDays = isPastCycle ? 0 : isFutureCycle ? cycle.days : diffDays(cycle.end, today) + 1;
  const remaining = salary - fixedTotal - presave + cycleIncome - cycleExpense;
  const dailyBudget = remainingDays > 0 ? Math.floor(remaining / remainingDays) : 0;
  const planAvailable = salary - fixedTotal - presave + cycleIncome;
  const budgetMode = data.budgetMode;
  const totalCycleBudget = planAvailable;
  const baseDailyBudget = Math.floor(totalCycleBudget / cycle.days);
  const elapsedDays = isPastCycle ? cycle.days : isFutureCycle ? 1 : diffDays(today, cycle.start) + 1;
  const spentBeforeToday = days.reduce((s, d) => d < today ? s + (totals[toKey(d)]?.exp || 0) : s, 0);
  const spentToday = !isPastCycle && !isFutureCycle ? totals[todayKey]?.exp || 0 : 0;
  const todayGuide = remainingDays > 0 ? Math.floor((totalCycleBudget - spentBeforeToday) / remainingDays) - spentToday : 0;
  const carryOverAmount = baseDailyBudget * (elapsedDays - 1) - spentBeforeToday;
  const todayMaxBudget = baseDailyBudget + carryOverAmount;
  const mainBudget = budgetMode === 'rollover' ? todayMaxBudget - spentToday : dailyBudget;
  const judgeBudget = budgetMode === 'rollover' ? baseDailyBudget : remainingDays > 0 ? dailyBudget : baseDailyBudget;
  const closedInfo = data.closedCycles[cycle.key];
  const isClosed = Boolean(closedInfo);
  const totalSavings = data.confirmedSavings;
  const closingAlert = !isClosed && remainingDays <= 3;
  const getStatus = date => {
    const exp = totals[toKey(date)]?.exp || 0;
    if (exp === 0) return date > today ? 'future' : 'nospend';
    return exp <= judgeBudget ? 'within' : 'over';
  };
  const statusCount = days.reduce((acc, d) => {
    acc[getStatus(d)] += 1;
    return acc;
  }, {
    nospend: 0,
    within: 0,
    over: 0,
    future: 0
  });
  const cycleLabel = `${cycle.start.getFullYear()}/${mdw(cycle.start)} 〜 ${mdw(cycle.end)}`;
  const holidayShifted = toKey(cycle.start) !== cycle.key;
  const shiftBadge = holidayShifted && React.createElement("span", {
    className: `inline-flex items-center gap-0.5 text-xs font-bold px-2 py-0.5 rounded-full border ${t.legend.within}`
  }, React.createElement(Zap, {
    className: "w-3 h-3"
  }), "\u571F\u65E5\u795D\u8ABF\u6574\uFF08", cycle.nominal.getMonth() + 1, "/", cycle.nominal.getDate(), "\u2192", cycle.start.getMonth() + 1, "/", cycle.start.getDate(), "\uFF09");
  const cycleBadge = isPastCycle ? '過去' : isFutureCycle ? '未来' : '今サイクル';
  const blanks = cycle.start.getDay();
  const patch = p => setData(prev => ({
    ...prev,
    ...p
  }));
  const addEntry = (k, entry) => setData(prev => ({
    ...prev,
    entries: {
      ...prev.entries,
      [k]: [...(prev.entries[k] || []), entry]
    }
  }));
  const deleteEntry = (k, id) => setData(prev => {
    const list = (prev.entries[k] || []).filter(e => e.id !== id);
    const entries = {
      ...prev.entries
    };
    if (list.length) entries[k] = list;else delete entries[k];
    return {
      ...prev,
      entries
    };
  });
  const saveIncome = ({
    salary: s,
    presave: p,
    setDefault
  }) => setData(prev => ({
    ...prev,
    cycles: {
      ...prev.cycles,
      [cycle.key]: {
        salary: s,
        presave: p
      }
    },
    ...(setDefault ? {
      defaultSalary: s,
      defaultPresave: p
    } : {})
  }));
  const closeCycle = () => {
    const amount = presave + Math.max(0, remaining);
    setData(prev => ({
      ...prev,
      confirmedSavings: prev.confirmedSavings + amount,
      closedCycles: {
        ...prev.closedCycles,
        [cycle.key]: {
          savedAmount: amount,
          closedAt: new Date().toISOString()
        }
      }
    }));
  };
  const reopenCycle = () => setData(prev => {
    const c = prev.closedCycles[cycle.key];
    if (!c) return prev;
    const closedCycles = {
      ...prev.closedCycles
    };
    delete closedCycles[cycle.key];
    return {
      ...prev,
      confirmedSavings: prev.confirmedSavings - c.savedAmount,
      closedCycles
    };
  });
  const restore = text => {
    try {
      const parsed = JSON.parse(text);
      const src = parsed && typeof parsed === 'object' && parsed.data && typeof parsed.data === 'object' ? parsed.data : parsed;
      if (!src || typeof src !== 'object' || Array.isArray(src)) {
        return {
          ok: false,
          message: 'JSONの形式が正しくありません'
        };
      }
      if (!['payday', 'fixedCosts', 'entries', 'cycles'].some(k => k in src)) {
        return {
          ok: false,
          message: 'さいふくる（PayCycle Wallet）のバックアップデータではありません'
        };
      }
      setData(normalizeData(src));
      setOffset(0);
      setToast('データを復元しました');
      return {
        ok: true,
        message: 'データを復元しました'
      };
    } catch (e) {
      return {
        ok: false,
        message: 'JSONの解析に失敗しました。コピー漏れがないか確認してください'
      };
    }
  };
  const heroClass = remaining < 0 ? 'bg-rose-50 border-rose-200 text-rose-900' : 'bg-white border-slate-200 text-slate-900';
  const glass = {
    backgroundColor: remaining < 0 ? '#ffffff' : '#f8fafc',
    border: '1px solid #e2e8f0'
  };
  const inputDate = inputDay ? fromKey(inputDay) : today;
  const inputKey = toKey(inputDate);
  const inputIsToday = inputKey === todayKey;
  const paydayText = data.payday === 99 ? '末日' : `${data.payday}日`;
  const screenTitle = (title, sub, right) => React.createElement("div", {
    className: "flex items-end justify-between px-1 pb-1"
  }, React.createElement("div", null, React.createElement("div", {
    className: "text-2xl font-extrabold tracking-tight"
  }, title), sub && React.createElement("div", {
    className: `text-xs mt-0.5 ${t.muted}`
  }, sub)), right);
  const backToToday = offset !== 0 && React.createElement("button", {
    onClick: () => setOffset(0),
    className: `text-xs font-bold px-3 py-1.5 rounded-full border ${t.chip}`
  }, "\u4ECA\u306E\u30B5\u30A4\u30AF\u30EB\u3078");
  const settingRow = (icon, label, value, onClick) => React.createElement("button", {
    onClick: onClick,
    className: "w-full flex items-center gap-3 px-4 py-3.5 text-left active:bg-slate-50"
  }, React.createElement("span", {
    className: "w-9 h-9 rounded-xl bg-slate-100 text-slate-600 flex items-center justify-center flex-shrink-0"
  }, icon), React.createElement("span", {
    className: "flex-1 font-semibold text-sm"
  }, label), value && React.createElement("span", {
    className: `text-sm ${t.muted}`
  }, value), React.createElement(ChevronRight, {
    className: "w-4 h-4 text-slate-400 flex-shrink-0"
  }));
  const TABS = [{
    id: 'home',
    label: 'ホーム',
    icon: React.createElement(Home, {
      className: "w-6 h-6"
    })
  }, {
    id: 'input',
    label: '入力',
    icon: React.createElement(SquarePen, {
      className: "w-6 h-6"
    })
  }, {
    id: 'calendar',
    label: 'カレンダー',
    icon: React.createElement(CalendarDays, {
      className: "w-6 h-6"
    })
  }, {
    id: 'settings',
    label: '設定',
    icon: React.createElement(Settings, {
      className: "w-6 h-6"
    })
  }];
  return React.createElement("div", {
    className: `min-h-screen ${t.page}`
  }, React.createElement("div", {
    className: `max-w-md mx-auto min-h-screen ${t.shell} ${t.text}`
  }, React.createElement("main", {
    className: "px-4 pt-5 pb-28 space-y-4"
  }, tab === 'home' && React.createElement(React.Fragment, null, screenTitle('ホーム', `${today.getFullYear()}/${mdw(today)}・給料日 ${paydayText}`, backToToday), React.createElement("section", {
    className: `rounded-3xl p-5 border shadow-sm ${heroClass}`
  }, React.createElement("div", {
    className: "flex items-center justify-between"
  }, React.createElement("div", {
    className: "text-sm font-semibold opacity-70"
  }, "\u73FE\u5728\u306E\u6B8B\u308A\u4F7F\u3048\u308B\u91D1\u984D"), React.createElement("span", {
    className: "text-xs font-bold px-2 py-1 rounded-full",
    style: glass
  }, cycleBadge)), React.createElement("div", {
    className: `text-5xl font-extrabold tracking-tight mt-2 break-all ${remaining < 0 ? 'text-rose-600' : ''}`
  }, yen(remaining)), React.createElement("div", {
    className: "text-xs opacity-90 mt-1"
  }, cycleLabel, "\u30FB\u6B8B\u308A", remainingDays, "\u65E5 / \u5168", cycle.days, "\u65E5"), shiftBadge && React.createElement("div", {
    className: "mt-1.5"
  }, shiftBadge), React.createElement("div", {
    className: "grid grid-cols-2 gap-2 mt-4"
  }, React.createElement("button", {
    onClick: () => setModal('income'),
    className: "rounded-2xl p-3 text-left",
    style: glass
  }, React.createElement("div", {
    className: "text-xs opacity-80 flex items-center gap-1"
  }, "\u7D66\u6599 ", React.createElement(Pencil, {
    className: "w-3 h-3"
  })), React.createElement("div", {
    className: "font-bold"
  }, "+", yen(salary))), React.createElement("button", {
    onClick: () => setModal('fixed'),
    className: "rounded-2xl p-3 text-left",
    style: glass
  }, React.createElement("div", {
    className: "text-xs opacity-80 flex items-center gap-1"
  }, "\u56FA\u5B9A\u8CBB\u5408\u8A08\uFF08", fixedOnCount, "\u4EF6\uFF09 ", React.createElement(Pencil, {
    className: "w-3 h-3"
  })), React.createElement("div", {
    className: "font-bold"
  }, "-", yen(fixedTotal))), React.createElement("button", {
    onClick: () => setModal('income'),
    className: "rounded-2xl p-3 text-left",
    style: glass
  }, React.createElement("div", {
    className: "text-xs opacity-80 flex items-center gap-1"
  }, "\u5148\u53D6\u308A\u8CAF\u91D1 ", React.createElement(Pencil, {
    className: "w-3 h-3"
  })), React.createElement("div", {
    className: "font-bold"
  }, "-", yen(presave))), React.createElement("div", {
    className: "rounded-2xl p-3",
    style: glass
  }, React.createElement("div", {
    className: "text-xs opacity-80"
  }, "\u65E5\u5225\u53CE\u652F"), React.createElement("div", {
    className: "font-bold text-sm leading-tight"
  }, "+", yen(cycleIncome), React.createElement("br", null), "-", yen(cycleExpense)))), React.createElement("div", {
    className: "text-xs opacity-75 mt-3 text-center"
  }, "\u7D66\u6599 \u2212 \u56FA\u5B9A\u8CBB \u2212 \u5148\u53D6\u308A\u8CAF\u91D1 \uFF0B \u81E8\u6642\u53CE\u5165 \u2212 \u65E5\u5225\u652F\u51FA")), React.createElement("section", {
    className: `rounded-3xl p-5 border shadow-sm ${t.budgetCard}`
  }, React.createElement("div", {
    className: `grid grid-cols-2 gap-1 p-1 rounded-xl border mb-3 ${t.soft}`
  }, [{
    id: 'redistribute',
    label: '均等再分配',
    icon: React.createElement(RefreshCw, {
      className: "w-4 h-4"
    })
  }, {
    id: 'rollover',
    label: '翌日繰越',
    icon: React.createElement(SkipForward, {
      className: "w-4 h-4"
    })
  }].map(m => React.createElement("button", {
    key: m.id,
    onClick: () => patch({
      budgetMode: m.id
    }),
    className: `py-2 rounded-lg font-bold text-sm flex items-center justify-center gap-1.5 transition-colors ${budgetMode === m.id ? 'bg-white text-slate-900 shadow-sm border border-slate-200' : t.muted}`
  }, m.icon, m.label))), React.createElement("div", {
    className: `text-sm font-bold flex items-center gap-1 ${t.sub}`
  }, React.createElement(Coins, {
    className: "w-4 h-4 text-amber-500"
  }), budgetMode === 'rollover' ? '今日あと使える金額' : `1日あたり使える金額（残り${remainingDays}日均等）`), React.createElement("div", {
    className: `text-4xl font-extrabold mt-2 ${mainBudget < 0 ? 'text-rose-500' : t.budgetText}`
  }, yen(mainBudget), budgetMode === 'redistribute' && React.createElement("span", {
    className: `text-base font-bold ml-1 ${t.muted}`
  }, "/\u65E5")), budgetMode === 'rollover' ? React.createElement("div", {
    className: "flex flex-wrap gap-1.5 mt-3 text-xs font-bold"
  }, React.createElement("span", {
    className: `px-2.5 py-1 rounded-full border ${t.chip}`
  }, "\u57FA\u672C ", yen(baseDailyBudget)), React.createElement("span", {
    className: `px-2.5 py-1 rounded-full border ${carryOverAmount >= 0 ? t.legend.nospend : t.legend.over}`
  }, "\u524D\u65E5\u7E70\u8D8A ", carryOverAmount >= 0 ? '+' : '-', yen(Math.abs(carryOverAmount))), React.createElement("span", {
    className: `px-2.5 py-1 rounded-full border ${t.chip}`
  }, "\u4ECA\u65E5 -", yen(spentToday))) : React.createElement("div", {
    className: `mt-3 rounded-xl border px-3 py-2 text-sm flex justify-between ${t.soft}`
  }, React.createElement("span", {
    className: t.muted
  }, "\u4ECA\u65E5\u306E\u6B8B\u308A\u76EE\u5B89"), React.createElement("span", {
    className: `font-bold ${todayGuide < 0 ? 'text-rose-500' : ''}`
  }, yen(todayGuide))), isPastCycle && React.createElement("div", {
    className: `mt-3 text-xs ${t.muted}`
  }, "\u3053\u306E\u30B5\u30A4\u30AF\u30EB\u306F\u7D42\u4E86\u3057\u3066\u3044\u307E\u3059\u3002\u30AB\u30EC\u30F3\u30C0\u30FC\u306E\u8272\u5206\u3051\u306F ", yen(judgeBudget), "/\u65E5 \u3092\u57FA\u6E96\u306B\u3057\u3066\u3044\u307E\u3059\u3002")), React.createElement("section", {
    className: `rounded-3xl p-5 border shadow-sm ${t.card}`
  }, React.createElement("div", {
    className: "flex items-center justify-between"
  }, React.createElement("div", {
    className: `text-sm font-bold flex items-center gap-1 ${t.sub}`
  }, React.createElement(PiggyBank, {
    className: `w-4 h-4 ${t.savingText}`
  }), "\u8CAF\u91D1\u984D\uFF08\u78BA\u5B9A\u5206\u306E\u7D2F\u8A08\uFF09"), React.createElement("button", {
    onClick: () => setModal('savings'),
    className: `text-xs font-semibold px-3 py-1.5 rounded-full border flex items-center gap-1 ${t.chip}`
  }, React.createElement(Pencil, {
    className: "w-3 h-3"
  }), "\u8ABF\u6574")), React.createElement("div", {
    className: `text-4xl font-extrabold mt-2 ${totalSavings < 0 ? 'text-rose-500' : t.savingText}`
  }, yen(totalSavings)), isClosed ? React.createElement("div", {
    className: `mt-3 rounded-xl border px-3 py-2 text-sm flex justify-between ${t.soft}`
  }, React.createElement("span", {
    className: t.muted
  }, "\u3046\u3061\u4ECA\u6708\u306E\u7DE0\u3081\u3067\u52A0\u7B97"), React.createElement("span", {
    className: "font-semibold"
  }, yen(closedInfo.savedAmount))) : React.createElement("div", {
    className: `mt-2 text-xs ${t.muted}`
  }, "\u4ECA\u6708\u306E\u5206\u306F\u3001\u6708\u672B\u306B\u300C\u4ECA\u6708\u306E\u7DE0\u3081\u300D\u3092\u3059\u308B\u3068\u52A0\u7B97\u3055\u308C\u307E\u3059\u3002"), React.createElement("button", {
    onClick: () => setModal('closing'),
    className: `w-full mt-3 py-3 rounded-xl font-bold flex items-center justify-center gap-2 border transition-colors ${isClosed ? t.legend.nospend : closingAlert ? 'bg-emerald-600 hover:bg-emerald-500 text-white border-emerald-600' : t.chip}`
  }, isClosed ? React.createElement(CheckCircle2, {
    className: "w-4 h-4"
  }) : React.createElement(Trophy, {
    className: "w-4 h-4"
  }), isClosed ? '締め完了（実績を見る）' : '今月の締め・実績'))), tab === 'input' && React.createElement(React.Fragment, null, screenTitle('入力', '支出・臨時収入を記録します'), React.createElement("div", {
    className: `rounded-2xl border p-2 flex items-center gap-2 ${t.card}`
  }, React.createElement("button", {
    onClick: () => setInputDay(toKey(addDays(inputDate, -1))),
    className: `p-2 rounded-xl border ${t.iconBtn}`,
    "aria-label": "\u524D\u306E\u65E5"
  }, React.createElement(ChevronLeft, {
    className: "w-5 h-5"
  })), React.createElement("label", {
    className: "relative flex-1 text-center cursor-pointer"
  }, React.createElement("span", {
    className: "font-bold"
  }, inputDate.getFullYear(), "/", mdw(inputDate)), React.createElement("span", {
    className: `block text-xs ${t.muted}`
  }, inputIsToday ? '今日' : 'タップで日付を選ぶ'), React.createElement("input", {
    type: "date",
    value: inputKey,
    onChange: e => e.target.value && setInputDay(e.target.value),
    className: "absolute inset-0 w-full h-full opacity-0 cursor-pointer",
    "aria-label": "\u65E5\u4ED8\u3092\u9078\u3076"
  })), React.createElement("button", {
    onClick: () => setInputDay(toKey(addDays(inputDate, 1))),
    className: `p-2 rounded-xl border ${t.iconBtn}`,
    "aria-label": "\u6B21\u306E\u65E5"
  }, React.createElement(ChevronRight, {
    className: "w-5 h-5"
  }))), !inputIsToday && React.createElement("div", {
    className: "text-center"
  }, React.createElement("button", {
    onClick: () => setInputDay(null),
    className: `text-xs font-bold px-3 py-1.5 rounded-full border ${t.chip}`
  }, "\u4ECA\u65E5\u306B\u623B\u308B")), React.createElement("section", {
    className: `rounded-3xl p-4 border shadow-sm ${t.card}`
  }, React.createElement(DayPanel, {
    t: t,
    entries: data.entries[inputKey] || [],
    judgeBudget: judgeBudget,
    isFutureDay: inputDate > today,
    onAdd: e => {
      addEntry(inputKey, e);
      setToast(e.type === 'expense' ? '支出を記録しました' : '収入を記録しました');
    },
    onDelete: id => deleteEntry(inputKey, id)
  }))), tab === 'calendar' && React.createElement(React.Fragment, null, screenTitle('カレンダー', `給料日 ${paydayText}で区切ったサイクル`, backToToday), React.createElement("div", {
    className: `grid grid-cols-2 gap-1 p-1 rounded-2xl border ${t.card}`
  }, [{
    id: 'calendar',
    label: 'カレンダー',
    icon: React.createElement(CalendarDays, {
      className: "w-4 h-4"
    })
  }, {
    id: 'analysis',
    label: 'カテゴリ分析',
    icon: React.createElement(BarChart3, {
      className: "w-4 h-4"
    })
  }].map(v => React.createElement("button", {
    key: v.id,
    onClick: () => setView(v.id),
    className: `py-2.5 rounded-xl font-bold text-sm flex items-center justify-center gap-1.5 transition-colors ${view === v.id ? 'bg-slate-100 text-slate-900' : t.muted}`
  }, v.icon, v.label))), React.createElement("section", {
    className: `rounded-3xl p-4 border shadow-sm ${t.card}`
  }, React.createElement("div", {
    className: "flex items-center justify-between mb-3"
  }, React.createElement("button", {
    onClick: () => setOffset(o => o - 1),
    className: `p-2 rounded-xl border ${t.iconBtn}`,
    "aria-label": "\u524D\u306E\u30B5\u30A4\u30AF\u30EB"
  }, React.createElement(ChevronLeft, {
    className: "w-5 h-5"
  })), React.createElement("div", {
    className: "text-center"
  }, React.createElement("div", {
    className: "font-bold text-sm"
  }, cycleLabel), shiftBadge && React.createElement("div", {
    className: "my-1"
  }, shiftBadge), React.createElement("div", {
    className: `text-xs ${t.muted}`
  }, cycleBadge, "\u30FB\u5168", cycle.days, "\u65E5", offset !== 0 && React.createElement("button", {
    onClick: () => setOffset(0),
    className: "ml-2 font-bold text-emerald-600 underline"
  }, "\u4ECA\u65E5\u3078"))), React.createElement("button", {
    onClick: () => setOffset(o => o + 1),
    className: `p-2 rounded-xl border ${t.iconBtn}`,
    "aria-label": "\u6B21\u306E\u30B5\u30A4\u30AF\u30EB"
  }, React.createElement(ChevronRight, {
    className: "w-5 h-5"
  }))), view === 'analysis' ? React.createElement(CategoryAnalysis, {
    t: t,
    cycleEntries: cycleEntries,
    fixedTotal: fixedTotal,
    fixedOnCount: fixedOnCount,
    includeFixed: includeFixed,
    onToggleFixed: () => setIncludeFixed(v => !v)
  }) : React.createElement(React.Fragment, null, React.createElement("div", {
    className: "flex flex-wrap gap-2 justify-center mb-3"
  }, React.createElement("span", {
    className: `text-xs font-bold px-2.5 py-1 rounded-full border ${t.legend.nospend}`
  }, "\u7DD1\uFF1A\u7121\u51FA\u8CBB ", statusCount.nospend, "\u65E5"), React.createElement("span", {
    className: `text-xs font-bold px-2.5 py-1 rounded-full border ${t.legend.within}`
  }, "\u9752\uFF1A\u4E88\u7B97\u5185 ", statusCount.within, "\u65E5"), React.createElement("span", {
    className: `text-xs font-bold px-2.5 py-1 rounded-full border ${t.legend.over}`
  }, "\u8D64\uFF1A\u4E88\u7B97\u8D85\u904E ", statusCount.over, "\u65E5")), React.createElement("div", {
    className: "grid grid-cols-7 gap-1 mb-1"
  }, WEEK.map((w, i) => React.createElement("div", {
    key: w,
    className: `text-center text-xs font-bold py-1 ${i === 0 ? t.sun : i === 6 ? t.sat : t.muted}`
  }, w))), React.createElement("div", {
    className: "grid grid-cols-7 gap-1"
  }, Array.from({
    length: blanks
  }).map((_, i) => React.createElement("div", {
    key: `blank-${i}`
  })), days.map((d, idx) => {
    const k = toKey(d);
    const v = totals[k] || {
      exp: 0,
      inc: 0
    };
    const status = getStatus(d);
    const isToday = k === todayKey;
    const showMonth = idx === 0 || d.getDate() === 1;
    const dow = d.getDay();
    const labelColor = dow === 0 || isJapaneseHoliday(d) ? t.sun : dow === 6 ? t.sat : '';
    return React.createElement("button", {
      key: k,
      onClick: () => setSelectedDay(k),
      className: `relative rounded-xl border p-1 text-left flex flex-col transition-transform active:scale-95 ${t.status[status]} ${isToday ? `ring-2 ring-slate-800 ring-offset-2 ${t.ringOffset}` : ''}`,
      style: {
        minHeight: 64
      }
    }, React.createElement("span", {
      className: `text-xs font-bold leading-tight ${labelColor}`
    }, showMonth ? `${d.getMonth() + 1}/${d.getDate()}` : d.getDate()), status === 'nospend' && React.createElement(Sparkles, {
      className: `absolute ${showMonth ? 'top-5' : 'top-1'} right-1 w-3 h-3 ${t.sparkle}`
    }), React.createElement("div", {
      className: "mt-auto leading-tight w-full"
    }, v.exp > 0 && React.createElement("div", {
      className: `font-bold truncate ${t.expText}`,
      style: {
        fontSize: 10
      }
    }, "-", compact(v.exp)), v.inc > 0 && React.createElement("div", {
      className: `font-bold truncate ${t.incText}`,
      style: {
        fontSize: 10
      }
    }, "+", compact(v.inc))));
  })), React.createElement("div", {
    className: `flex items-start gap-2 mt-4 text-xs ${t.muted}`
  }, React.createElement(Info, {
    className: "w-4 h-4 flex-shrink-0 mt-0.5"
  }), React.createElement("span", null, "\u65E5\u4ED8\u3092\u30BF\u30C3\u30D7\u3057\u3066\u652F\u51FA\u30FB\u81E8\u6642\u53CE\u5165\u3092\u8A18\u9332\u3067\u304D\u307E\u3059\u3002\u8272\u5206\u3051\u306F1\u65E5\u4E88\u7B97 ", yen(judgeBudget), " \u3092\u57FA\u6E96\u306B\u3057\u3066\u3044\u307E\u3059\u3002"))))), tab === 'settings' && React.createElement(React.Fragment, null, screenTitle('設定'), React.createElement("div", null, React.createElement("div", {
    className: `text-xs font-bold px-1 mb-1.5 ${t.muted}`
  }, "\u304A\u91D1\u306E\u8A2D\u5B9A"), React.createElement("div", {
    className: `rounded-2xl border divide-y divide-slate-100 overflow-hidden ${t.card}`
  }, settingRow(React.createElement(Coins, {
    className: "w-5 h-5"
  }), '給料・先取り貯金', yen(salary), () => setModal('income')), settingRow(React.createElement(Receipt, {
    className: "w-5 h-5"
  }), '固定費', yen(fixedTotal), () => setModal('fixed')), settingRow(React.createElement(CalendarDays, {
    className: "w-5 h-5"
  }), '給料日', paydayText, () => setModal('settings')))), React.createElement("div", null, React.createElement("div", {
    className: `text-xs font-bold px-1 mb-1.5 ${t.muted}`
  }, "\u8CAF\u91D1"), React.createElement("div", {
    className: `rounded-2xl border divide-y divide-slate-100 overflow-hidden ${t.card}`
  }, settingRow(React.createElement(PiggyBank, {
    className: "w-5 h-5"
  }), '確定済み貯金の調整', yen(data.confirmedSavings), () => setModal('savings')))), React.createElement("div", null, React.createElement("div", {
    className: `text-xs font-bold px-1 mb-1.5 ${t.muted}`
  }, "\u30C7\u30FC\u30BF"), React.createElement("div", {
    className: `rounded-2xl border divide-y divide-slate-100 overflow-hidden ${t.card}`
  }, settingRow(React.createElement(Database, {
    className: "w-5 h-5"
  }), 'バックアップと復元', '', () => setModal('backup')))))), React.createElement("nav", {
    className: "bottom-nav fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-slate-200"
  }, React.createElement("div", {
    className: "max-w-md mx-auto grid grid-cols-4"
  }, TABS.map(x => React.createElement("button", {
    key: x.id,
    onClick: () => setTab(x.id),
    className: `pt-2 pb-2 flex flex-col items-center gap-0.5 text-[11px] font-bold ${tab === x.id ? 'text-emerald-600' : 'text-slate-400'}`,
    "aria-current": tab === x.id ? 'page' : undefined
  }, x.icon, x.label)))), modal === 'fixed' && React.createElement(FixedCostModal, {
    t: t,
    fixedCosts: data.fixedCosts,
    onChange: list => patch({
      fixedCosts: list
    }),
    onClose: () => setModal(null)
  }), modal === 'income' && React.createElement(IncomeModal, {
    t: t,
    cycleLabel: cycleLabel,
    salary: salary,
    presave: presave,
    fixedTotal: fixedTotal,
    onSave: v => {
      saveIncome(v);
      setToast('給料・先取り貯金を保存しました');
    },
    onClose: () => setModal(null)
  }), modal === 'settings' && React.createElement(SettingsModal, {
    t: t,
    payday: data.payday,
    rule: data.paydayHolidayRule,
    today: today,
    onRuleChange: r => {
      patch({
        paydayHolidayRule: r
      });
      setOffset(0);
    },
    onChange: p => {
      patch({
        payday: p
      });
      setOffset(0);
    },
    onClose: () => setModal(null)
  }), modal === 'savings' && React.createElement(SavingsModal, {
    t: t,
    confirmed: data.confirmedSavings,
    onChange: v => patch({
      confirmedSavings: v
    }),
    onClose: () => setModal(null)
  }), modal === 'closing' && React.createElement(ClosingModal, {
    t: t,
    cycleLabel: cycleLabel,
    statusCount: statusCount,
    presave: presave,
    remaining: remaining,
    closed: closedInfo,
    onCloseCycle: closeCycle,
    onReopen: reopenCycle,
    onClose: () => setModal(null)
  }), modal === 'backup' && React.createElement(BackupModal, {
    t: t,
    data: data,
    storageOk: storageOk,
    onRestore: restore,
    onClose: () => setModal(null)
  }), selectedDay && React.createElement(DayModal, {
    key: selectedDay,
    t: t,
    date: fromKey(selectedDay),
    entries: data.entries[selectedDay] || [],
    judgeBudget: judgeBudget,
    isFutureDay: fromKey(selectedDay) > today,
    onAdd: e => addEntry(selectedDay, e),
    onDelete: id => deleteEntry(selectedDay, id),
    onClose: () => setSelectedDay(null)
  }), toast && React.createElement("div", {
    className: "fixed bottom-24 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-full bg-slate-900 text-white text-sm font-semibold shadow-xl border border-slate-700"
  }, toast)));
}
ReactDOM.createRoot(document.getElementById('root')).render(React.createElement(PayCycleWallet, null));