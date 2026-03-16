import { createContext, useContext, useState, useCallback, useEffect, useRef } from 'react';
import type { ReactNode } from 'react';
import type {
  AuthContextValue,
  AuthState,
  AuthUser,
  LoginRequest,
  LoginResponse,
  RefreshResponse,
} from '../models/auth.models';
import { POST } from '../utils/http';

const AUTH_API_BASE = import.meta.env.VITE_AUTH_API_BASE_URL;
const TOKEN_EXPIRY_MINS = 30;
const REFRESH_BUFFER_MS = 2 * 60 * 1000;

const AuthContext = createContext<AuthContextValue>({
  user: null,
  isAuthenticated: false,
  isLoading: true,
  login: async () => {},
  logout: () => {},
});

const getStoredTokens = () => {
  try {
    const accessToken = sessionStorage.getItem('accessToken');
    const refreshToken = sessionStorage.getItem('refreshToken');
    const expiresAt = sessionStorage.getItem('tokenExpiresAt');
    return { accessToken, refreshToken, expiresAt: expiresAt ? Number(expiresAt) : null };
  } catch {
    return { accessToken: null, refreshToken: null, expiresAt: null };
  }
};

const storeTokens = (accessToken: string, refreshToken: string) => {
  const expiresAt = Date.now() + TOKEN_EXPIRY_MINS * 60 * 1000;
  sessionStorage.setItem('accessToken', accessToken);
  sessionStorage.setItem('refreshToken', refreshToken);
  sessionStorage.setItem('tokenExpiresAt', String(expiresAt));
};

const clearTokens = () => {
  sessionStorage.removeItem('accessToken');
  sessionStorage.removeItem('refreshToken');
  sessionStorage.removeItem('tokenExpiresAt');
  sessionStorage.removeItem('authUser');
};

const storeUser = (user: AuthUser) => {
  sessionStorage.setItem('authUser', JSON.stringify(user));
};

const getStoredUser = (): AuthUser | null => {
  try {
    const stored = sessionStorage.getItem('authUser');
    return stored ? (JSON.parse(stored) as AuthUser) : null;
  } catch {
    return null;
  }
};

const refreshAccessToken = (refreshToken: string): Promise<RefreshResponse> => {
  return POST<RefreshResponse>(
    '/auth/refresh',
    { refreshToken, expiresInMins: TOKEN_EXPIRY_MINS },
    { baseUrl: AUTH_API_BASE },
  );
};


export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [state, setState] = useState<AuthState>({
    user: null,
    isAuthenticated: false,
    isLoading: true,
  });

  const refreshTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const scheduleRefresh = useCallback((expiresAt: number, currentRefreshToken: string) => {
    if (refreshTimerRef.current) {
      clearTimeout(refreshTimerRef.current);
    }

    const delay = Math.max(expiresAt - Date.now() - REFRESH_BUFFER_MS, 0);

    refreshTimerRef.current = setTimeout(async () => {
      try {
        const data = await refreshAccessToken(currentRefreshToken);
        storeTokens(data.accessToken, data.refreshToken);
        const { expiresAt: newExpiry } = getStoredTokens();
        if (newExpiry) {
          scheduleRefresh(newExpiry, data.refreshToken);
        }
      } catch {
        clearTokens();
        setState({ user: null, isAuthenticated: false, isLoading: false });
      }
    }, delay);
  }, []);

  useEffect(() => {
    const init = async () => {
      const { accessToken, refreshToken, expiresAt } = getStoredTokens();
      const storedUser = getStoredUser();

      if (!accessToken || !refreshToken || !expiresAt) {
        clearTokens();
        setState({ user: null, isAuthenticated: false, isLoading: false });
        return;
      }

      if (Date.now() >= expiresAt) {
        try {
          const data = await refreshAccessToken(refreshToken);
          storeTokens(data.accessToken, data.refreshToken);
          const { expiresAt: newExpiry } = getStoredTokens();

          if (storedUser && newExpiry) {
            setState({ user: storedUser, isAuthenticated: true, isLoading: false });
            scheduleRefresh(newExpiry, data.refreshToken);
            return;
          }
        } catch {
          clearTokens();
          setState({ user: null, isAuthenticated: false, isLoading: false });
          return;
        }
      }

      if (storedUser) {
        setState({ user: storedUser, isAuthenticated: true, isLoading: false });
        scheduleRefresh(expiresAt, refreshToken);
      } else {
        clearTokens();
        setState({ user: null, isAuthenticated: false, isLoading: false });
      }
    };

    init();

    return () => {
      if (refreshTimerRef.current) {
        clearTimeout(refreshTimerRef.current);
      }
    };
  }, [scheduleRefresh]);

  const login = useCallback(async (credentials: LoginRequest) => {
    const data = await POST<LoginResponse>(
      '/auth/login',
      {
        username: credentials.username,
        password: credentials.password,
        expiresInMins: TOKEN_EXPIRY_MINS,
      },
      { baseUrl: AUTH_API_BASE },
    );

    const user: AuthUser = {
      id: data.id,
      username: data.username,
      email: data.email,
      firstName: data.firstName,
      lastName: data.lastName,
      gender: data.gender,
      image: data.image,
    };

    storeTokens(data.accessToken, data.refreshToken);
    storeUser(user);
    setState({ user, isAuthenticated: true, isLoading: false });

    const { expiresAt } = getStoredTokens();
    if (expiresAt) {
      scheduleRefresh(expiresAt, data.refreshToken);
    }
  }, [scheduleRefresh]);

  const logout = useCallback(() => {
    if (refreshTimerRef.current) {
      clearTimeout(refreshTimerRef.current);
    }
    clearTokens();
    setState({ user: null, isAuthenticated: false, isLoading: false });
  }, []);

  return (
    <AuthContext.Provider value={{ ...state, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
