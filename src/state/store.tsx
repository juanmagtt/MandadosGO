import React, { createContext, useContext, useEffect, useMemo, useReducer } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export type PaymentMethod = 'cash' | 'card' | 'wallet' | 'nequi';
export type OrderService = 'Hacer mandado' | 'Enviar paquete' | 'Supermercado';

export type Order = {
  id: string;
  service: OrderService;
  pickup: string;
  dropoff: string;
  notes: string;
  price: number;
  createdAt: number;
  status: 'Creado' | 'En camino' | 'Entregado';
  paymentMethod?: PaymentMethod;
  paid?: boolean;
};

type User = {
  id?: string;
  name: string;
  email?: string;
  phone?: string;
  role?: 'CLIENTE' | 'REPARTIDOR' | 'ADMIN';
};

type Session = {
  accessToken: string;
  refreshToken: string;
};

type State = {
  booted: boolean;
  user: User | null;
  session: Session | null;
  currentOrder: Order | null;
  history: Order[];
};

type Action =
  | { type: 'BOOT'; payload: Pick<State, 'user' | 'session' | 'history' | 'currentOrder'> }
  | { type: 'LOGIN'; payload: { user: User; session: Session } }
  | { type: 'LOGOUT' }
  | { type: 'CREATE_ORDER'; payload: Order }
  | { type: 'UPDATE_CURRENT_ORDER'; payload: Partial<Order> }
  | { type: 'COMPLETE_ORDER' }
  | { type: 'SET_HISTORY'; payload: Order[] };

const STORAGE_KEY = 'MANDADOSGO_V1';

const initialState: State = {
  booted: false,
  user: null,
  session: null,
  currentOrder: null,
  history: [],
};

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'BOOT':
      return { ...state, booted: true, ...action.payload };
    case 'LOGIN':
      return { ...state, user: action.payload.user, session: action.payload.session };
    case 'LOGOUT':
      return { ...state, user: null, session: null, currentOrder: null, history: [] };
    case 'CREATE_ORDER':
      return { ...state, currentOrder: action.payload, history: [action.payload, ...state.history] };
    case 'UPDATE_CURRENT_ORDER':
      if (!state.currentOrder) return state;
      return {
        ...state,
        currentOrder: { ...state.currentOrder, ...action.payload },
        history: state.history.map((o) => (o.id === state.currentOrder?.id ? { ...o, ...action.payload } : o)),
      };
    case 'COMPLETE_ORDER':
      if (!state.currentOrder) return state;
      return {
        ...state,
        currentOrder: { ...state.currentOrder, status: 'Entregado' },
        history: state.history.map((o) => (o.id === state.currentOrder?.id ? { ...o, status: 'Entregado' } : o)),
      };
    case 'SET_HISTORY':
      return { ...state, history: action.payload };
    default:
      return state;
  }
}

type Store = State & {
  dispatch: React.Dispatch<Action>;
  login: (u: User, session: Session) => void;
  logout: () => void;
  createOrder: (order: Omit<Order, 'id' | 'createdAt' | 'status'>) => Order;
  setPayment: (method: PaymentMethod) => void;
  markPaid: () => void;
};

const StoreContext = createContext<Store | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (!raw) {
          dispatch({ type: 'BOOT', payload: { user: null, session: null, history: [], currentOrder: null } });
          return;
        }
        const parsed = JSON.parse(raw) as Pick<State, 'user' | 'session' | 'history' | 'currentOrder'>;
        dispatch({
          type: 'BOOT',
          payload: {
            user: parsed.user ?? null,
            session: parsed.session ?? null,
            history: parsed.history ?? [],
            currentOrder: parsed.currentOrder ?? null,
          },
        });
      } catch {
        dispatch({ type: 'BOOT', payload: { user: null, session: null, history: [], currentOrder: null } });
      }
    })();
  }, []);

  useEffect(() => {
    if (!state.booted) return;
    const payload: Pick<State, 'user' | 'session' | 'history' | 'currentOrder'> = {
      user: state.user,
      session: state.session,
      history: state.history,
      currentOrder: state.currentOrder,
    };
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(payload)).catch(() => {});
  }, [state]);

  const store = useMemo<Store>(() => {
    const login = (u: User, session: Session) => dispatch({ type: 'LOGIN', payload: { user: u, session } });
    const logout = () => dispatch({ type: 'LOGOUT' });

    const createOrder = (order: Omit<Order, 'id' | 'createdAt' | 'status'>) => {
      const full: Order = {
        ...order,
        id: `${Date.now()}`,
        createdAt: Date.now(),
        status: 'Creado',
      };
      dispatch({ type: 'CREATE_ORDER', payload: full });
      return full;
    };

    const setPayment = (method: PaymentMethod) => {
      dispatch({ type: 'UPDATE_CURRENT_ORDER', payload: { paymentMethod: method } });
    };

    const markPaid = () => {
      dispatch({ type: 'UPDATE_CURRENT_ORDER', payload: { paid: true } });
    };

    return { ...state, dispatch, login, logout, createOrder, setPayment, markPaid };
  }, [state]);

  return <StoreContext.Provider value={store}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
