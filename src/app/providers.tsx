'use client';

import { useRef, useState, useEffect, useMemo } from 'react';
import { Provider, useSelector, useDispatch } from 'react-redux';
import { AppRouterCacheProvider } from '@mui/material-nextjs/v16-appRouter';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { makeStore, AppStore, RootState } from '../store/store';
import { setThemeMode, ThemeMode } from '../store/slices/themeSlice';

// Redux ile Material-UI temasını bağlayan iç wrapper
function MUIThemeProvider({ children }: { children: React.ReactNode }) {
  const dispatch = useDispatch();
  const mode = useSelector((state: RootState) => state.theme.mode);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const savedMode = localStorage.getItem('appTheme') as ThemeMode;
    if (savedMode) {
      dispatch(setThemeMode(savedMode));
    } else {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      dispatch(setThemeMode(prefersDark ? 'dark' : 'light'));
    }
    setMounted(true);
  }, [dispatch]);

  const theme = useMemo(
    () =>
      createTheme({
        palette: {
          mode,
          ...(mode === 'light'
            ? {
                background: {
                  default: '#f8fafc',
                  paper: '#ffffff',
                },
                text: {
                  primary: '#0f172a',
                  secondary: '#475569',
                },
              }
            : {
                background: {
                  default: '#0f172a',
                  paper: '#1e293b',
                },
                text: {
                  primary: '#ffffff',
                  secondary: '#cbd5e1',
                },
              }),
        },
      }),
    [mode]
  );

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {mounted ? children : <div style={{ visibility: 'hidden' }}>{children}</div>}
    </ThemeProvider>
  );
}

export default function Providers({ children }: { children: React.ReactNode }) {
  const storeRef = useRef<AppStore | null>(null);

  if (!storeRef.current) {
    storeRef.current = makeStore();
  }

  return (
    <Provider store={storeRef.current}>
      <AppRouterCacheProvider>
        <MUIThemeProvider>{children}</MUIThemeProvider>
      </AppRouterCacheProvider>
    </Provider>
  );
}