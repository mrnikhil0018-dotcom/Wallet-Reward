import AsyncStorage from "@react-native-async-storage/async-storage";
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

export type Operator = "Airtel" | "Jio" | "Vi" | "BSNL";

export interface Transaction {
  id: string;
  type: "recharge" | "cashback" | "withdrawal" | "referral" | "checkin";
  amount: number;
  description: string;
  status: "success" | "pending" | "failed";
  date: string;
  operator?: Operator;
  mobile?: string;
}

export interface ScratchCard {
  id: string;
  amount: number;
  scratched: boolean;
  expiresAt: string;
}

export interface User {
  phone: string;
  name: string;
  email?: string;
  referralCode: string;
  totalReferrals: number;
  lastCheckIn?: string;
  checkInStreak: number;
}

interface AppState {
  isLoggedIn: boolean;
  user: User | null;
  walletBalance: number;
  transactions: Transaction[];
  scratchCards: ScratchCard[];
  totalCashback: number;
}

interface AppContextValue extends AppState {
  login: (phone: string) => Promise<void>;
  logout: () => Promise<void>;
  addTransaction: (tx: Omit<Transaction, "id" | "date">) => Promise<void>;
  addCashback: (amount: number, description: string) => Promise<void>;
  withdrawWallet: (amount: number) => Promise<boolean>;
  scratchCard: (cardId: string) => Promise<number>;
  doCheckIn: () => Promise<number>;
  updateUser: (updates: Partial<User>) => Promise<void>;
}

const AppContext = createContext<AppContextValue | null>(null);

const STORAGE_KEY = "billease_state";

function generateId() {
  return Date.now().toString() + Math.random().toString(36).substr(2, 9);
}

function generateReferralCode() {
  return "BE" + Math.random().toString(36).substr(2, 6).toUpperCase();
}

function makeCards(count: number): ScratchCard[] {
  return Array.from({ length: count }, () => ({
    id: generateId(),
    amount: [5, 10, 15, 20, 25, 50][Math.floor(Math.random() * 6)],
    scratched: false,
    expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
  }));
}

const DEFAULT_STATE: AppState = {
  isLoggedIn: false,
  user: null,
  walletBalance: 0,
  transactions: [],
  scratchCards: [],
  totalCashback: 0,
};

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AppState>(DEFAULT_STATE);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY).then((raw) => {
      if (raw) {
        try {
          setState(JSON.parse(raw));
        } catch {
          setState(DEFAULT_STATE);
        }
      }
      setLoaded(true);
    });
  }, []);

  const save = useCallback(async (newState: AppState) => {
    setState(newState);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newState));
  }, []);

  const login = useCallback(
    async (phone: string) => {
      const user: User = {
        phone,
        name: "BillEase User",
        referralCode: generateReferralCode(),
        totalReferrals: 0,
        checkInStreak: 0,
      };
      const cards = makeCards(2);
      await save({
        ...state,
        isLoggedIn: true,
        user,
        walletBalance: 50,
        scratchCards: cards,
        transactions: [
          {
            id: generateId(),
            type: "cashback",
            amount: 50,
            description: "Welcome bonus",
            status: "success",
            date: new Date().toISOString(),
          },
        ],
        totalCashback: 50,
      });
    },
    [state, save]
  );

  const logout = useCallback(async () => {
    await save(DEFAULT_STATE);
  }, [save]);

  const addTransaction = useCallback(
    async (tx: Omit<Transaction, "id" | "date">) => {
      const newTx: Transaction = {
        ...tx,
        id: generateId(),
        date: new Date().toISOString(),
      };
      const newState: AppState = {
        ...state,
        transactions: [newTx, ...state.transactions],
      };
      await save(newState);
    },
    [state, save]
  );

  const addCashback = useCallback(
    async (amount: number, description: string) => {
      const newTx: Transaction = {
        id: generateId(),
        type: "cashback",
        amount,
        description,
        status: "success",
        date: new Date().toISOString(),
      };
      await save({
        ...state,
        walletBalance: state.walletBalance + amount,
        totalCashback: state.totalCashback + amount,
        transactions: [newTx, ...state.transactions],
      });
    },
    [state, save]
  );

  const withdrawWallet = useCallback(
    async (amount: number) => {
      if (state.walletBalance < amount) return false;
      const newTx: Transaction = {
        id: generateId(),
        type: "withdrawal",
        amount,
        description: "Withdrawal to UPI",
        status: "success",
        date: new Date().toISOString(),
      };
      await save({
        ...state,
        walletBalance: state.walletBalance - amount,
        transactions: [newTx, ...state.transactions],
      });
      return true;
    },
    [state, save]
  );

  const scratchCard = useCallback(
    async (cardId: string) => {
      const card = state.scratchCards.find((c) => c.id === cardId);
      if (!card || card.scratched) return 0;
      const updatedCards = state.scratchCards.map((c) =>
        c.id === cardId ? { ...c, scratched: true } : c
      );
      const newTx: Transaction = {
        id: generateId(),
        type: "cashback",
        amount: card.amount,
        description: "Scratch card reward",
        status: "success",
        date: new Date().toISOString(),
      };
      await save({
        ...state,
        scratchCards: updatedCards,
        walletBalance: state.walletBalance + card.amount,
        totalCashback: state.totalCashback + card.amount,
        transactions: [newTx, ...state.transactions],
      });
      return card.amount;
    },
    [state, save]
  );

  const doCheckIn = useCallback(async () => {
    const today = new Date().toDateString();
    if (state.user?.lastCheckIn === today) return 0;
    const reward = 2 + (state.user?.checkInStreak ?? 0);
    const cappedReward = Math.min(reward, 10);
    const newTx: Transaction = {
      id: generateId(),
      type: "checkin",
      amount: cappedReward,
      description: "Daily check-in reward",
      status: "success",
      date: new Date().toISOString(),
    };
    await save({
      ...state,
      user: state.user
        ? {
            ...state.user,
            lastCheckIn: today,
            checkInStreak: (state.user.checkInStreak ?? 0) + 1,
          }
        : null,
      walletBalance: state.walletBalance + cappedReward,
      totalCashback: state.totalCashback + cappedReward,
      transactions: [newTx, ...state.transactions],
    });
    return cappedReward;
  }, [state, save]);

  const updateUser = useCallback(
    async (updates: Partial<User>) => {
      if (!state.user) return;
      await save({ ...state, user: { ...state.user, ...updates } });
    },
    [state, save]
  );

  if (!loaded) return null;

  return (
    <AppContext.Provider
      value={{
        ...state,
        login,
        logout,
        addTransaction,
        addCashback,
        withdrawWallet,
        scratchCard,
        doCheckIn,
        updateUser,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be inside AppProvider");
  return ctx;
}
