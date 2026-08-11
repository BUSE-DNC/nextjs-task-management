import { configureStore, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { api } from '../services/api';

// 🔹 Reducer ve API slice importları
import kullaniciReducer from './kullaniciStore';
import themeReducer from './slices/themeSlice';
import { postApi } from './slices/postSlice';
import { photoApi } from './slices/photoSlice';
import { albumApi } from './slices/albumSlice';

// 🔹 Kullanıcı Tipi Tanımı
export interface IUser {
  id: number;
  name: string;
  username: string;
  email?: string;
  role?: string;
}

// --- AUTH SLICE ---
interface AuthState {
  isLoggedIn: boolean;
  user: IUser | null;
}

const initialAuthState: AuthState = {
  isLoggedIn: false,
  user: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState: initialAuthState,
  reducers: {
    setAuthState: (state, action: PayloadAction<boolean>) => {
      state.isLoggedIn = action.payload;
    },
    loginSuccess: (state, action: PayloadAction<IUser | undefined>) => {
      state.isLoggedIn = true;
      if (action.payload) {
        state.user = action.payload;
      }
      if (typeof window !== 'undefined') {
        localStorage.setItem('isLoggedIn', 'true');
      }
    },
    logoutSuccess: (state) => {
      state.isLoggedIn = false;
      state.user = null;
      if (typeof window !== 'undefined') {
        localStorage.removeItem('isLoggedIn');
        localStorage.removeItem('currentUser');
        localStorage.removeItem('userRole');
      }
    },
  },
});

// --- COMMON (GLOBAL DIALOG) SLICE ---
interface CommonState {
  dialog: {
    isOpen: boolean;
    title: string;
    message: string;
    onConfirmKey: string;
    targetId: number | string | null;
  };
}

const initialCommonState: CommonState = {
  dialog: {
    isOpen: false,
    title: '',
    message: '',
    onConfirmKey: '',
    targetId: null,
  },
};

const commonSlice = createSlice({
  name: 'common',
  initialState: initialCommonState,
  reducers: {
    openDialog: (
      state,
      action: PayloadAction<{
        title: string;
        message: string;
        onConfirmKey: string;
        targetId: number | string | null;
      }>
    ) => {
      state.dialog.isOpen = true;
      state.dialog.title = action.payload.title;
      state.dialog.message = action.payload.message;
      state.dialog.onConfirmKey = action.payload.onConfirmKey;
      state.dialog.targetId = action.payload.targetId;
    },
    closeDialog: (state) => {
      state.dialog.isOpen = false;
      state.dialog.targetId = null;
      state.dialog.onConfirmKey = '';
    },
  },
});

export const { setAuthState, loginSuccess, logoutSuccess } = authSlice.actions;
export const { openDialog, closeDialog } = commonSlice.actions;

// --- STORE CREATION ---
export const makeStore = () =>
  configureStore({
    reducer: {
      auth: authSlice.reducer,
      common: commonSlice.reducer,
      kullanici: kullaniciReducer,
      theme: themeReducer,
      [api.reducerPath]: api.reducer,
      [postApi.reducerPath]: postApi.reducer,
      [photoApi.reducerPath]: photoApi.reducer,
      [albumApi.reducerPath]: albumApi.reducer,
    },
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware().concat(
        api.middleware,
        postApi.middleware,
        photoApi.middleware,
        albumApi.middleware
      ),
  });

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore['getState']>;
export type AppDispatch = AppStore['dispatch'];