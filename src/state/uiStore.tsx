import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useReducer,
  type ReactNode,
} from 'react';
import type { CategoryFilter, CategoryId, ThemePolarity } from '../data/types.ts';

export const NOTICE_STORAGE_KEY = 'pd_notice_seen';

export type ActiveOverlay = 'none' | 'menu' | 'cart' | 'demo-notice';
export type MenuLevel = 'main' | 'collection' | 'category';
export type FrameMode = 'document' | 'stage';

export interface ShellThemeState {
  polarity: ThemePolarity;
  bgCenter?: string;
  bgEdge?: string;
  frameMode: FrameMode;
}

export const DEFAULT_SHELL_THEME: ShellThemeState = {
  polarity: 'dark',
  frameMode: 'document',
};

export interface UiState {
  activeOverlay: ActiveOverlay;
  menuLevel: MenuLevel;
  menuCategory: CategoryId;
  menuDirection: 1 | -1;
  activeCategory: CategoryFilter;
  noticeDismissed: boolean;
  shellTheme: ShellThemeState;
}

export type UiAction =
  | { type: 'OPEN_MENU' }
  | { type: 'TOGGLE_MENU' }
  | { type: 'MENU_GO_COLLECTION' }
  | { type: 'MENU_GO_CATEGORY'; category: CategoryId }
  | { type: 'MENU_GO_BACK' }
  | { type: 'OPEN_CART' }
  | { type: 'TOGGLE_CART' }
  | { type: 'OPEN_DEMO_NOTICE' }
  | { type: 'CLOSE_OVERLAYS' }
  | { type: 'SET_ACTIVE_CATEGORY'; category: CategoryFilter }
  | { type: 'DISMISS_NOTICE' }
  | { type: 'SET_SHELL_THEME'; theme: ShellThemeState }
  | { type: 'RESET_SHELL_THEME' };

export function readNoticeDismissed(): boolean {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return false;
    }
    return window.localStorage.getItem(NOTICE_STORAGE_KEY) === '1';
  } catch {
    return false;
  }
}

function persistNoticeDismissed(): void {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem(NOTICE_STORAGE_KEY, '1');
    }
  } catch {
    // Ignore restricted browser storage safely.
  }
}

export function createInitialUiState(overrides?: Partial<UiState>): UiState {
  return {
    activeOverlay: 'none',
    menuLevel: 'main',
    menuCategory: 'leather',
    menuDirection: 1,
    activeCategory: 'all',
    noticeDismissed: readNoticeDismissed(),
    shellTheme: DEFAULT_SHELL_THEME,
    ...overrides,
  };
}

export function uiReducer(state: UiState, action: UiAction): UiState {
  switch (action.type) {
    case 'OPEN_MENU':
      return {
        ...state,
        activeOverlay: 'menu',
        menuLevel: 'main',
        menuDirection: 1,
      };

    case 'TOGGLE_MENU':
      if (state.activeOverlay === 'menu') {
        return {
          ...state,
          activeOverlay: 'none',
          menuLevel: 'main',
          menuDirection: -1,
        };
      }
      return {
        ...state,
        activeOverlay: 'menu',
        menuLevel: 'main',
        menuDirection: 1,
      };

    case 'MENU_GO_COLLECTION':
      if (state.activeOverlay !== 'menu') {
        return state;
      }
      return {
        ...state,
        menuLevel: 'collection',
        menuDirection: 1,
      };

    case 'MENU_GO_CATEGORY':
      if (state.activeOverlay !== 'menu') {
        return state;
      }
      return {
        ...state,
        menuLevel: 'category',
        menuCategory: action.category,
        menuDirection: 1,
      };

    case 'MENU_GO_BACK':
      if (state.activeOverlay !== 'menu') {
        return state;
      }
      if (state.menuLevel === 'category') {
        return {
          ...state,
          menuLevel: 'collection',
          menuDirection: -1,
        };
      }
      if (state.menuLevel === 'collection') {
        return {
          ...state,
          menuLevel: 'main',
          menuDirection: -1,
        };
      }
      return state;

    case 'OPEN_CART':
      return {
        ...state,
        activeOverlay: 'cart',
        menuLevel: 'main',
      };

    case 'TOGGLE_CART':
      return {
        ...state,
        activeOverlay: state.activeOverlay === 'cart' ? 'none' : 'cart',
        menuLevel: 'main',
      };

    case 'OPEN_DEMO_NOTICE':
      return {
        ...state,
        activeOverlay: 'demo-notice',
        menuLevel: 'main',
      };

    case 'CLOSE_OVERLAYS':
      if (state.activeOverlay === 'none' && state.menuLevel === 'main') {
        return state;
      }
      return {
        ...state,
        activeOverlay: 'none',
        menuLevel: 'main',
      };

    case 'SET_ACTIVE_CATEGORY':
      return {
        ...state,
        activeCategory: action.category,
      };

    case 'DISMISS_NOTICE':
      return {
        ...state,
        noticeDismissed: true,
      };

    case 'SET_SHELL_THEME':
      if (
        state.shellTheme.polarity === action.theme.polarity &&
        state.shellTheme.bgCenter === action.theme.bgCenter &&
        state.shellTheme.bgEdge === action.theme.bgEdge &&
        state.shellTheme.frameMode === action.theme.frameMode
      ) {
        return state;
      }
      return {
        ...state,
        shellTheme: action.theme,
      };

    case 'RESET_SHELL_THEME':
      if (state.shellTheme === DEFAULT_SHELL_THEME) {
        return state;
      }
      return {
        ...state,
        shellTheme: DEFAULT_SHELL_THEME,
      };
  }
}

export interface UiContextValue {
  activeOverlay: ActiveOverlay;
  isMenuOpen: boolean;
  isCartOpen: boolean;
  isDemoNoticeOpen: boolean;
  menuLevel: MenuLevel;
  menuCategory: CategoryId;
  menuDirection: 1 | -1;
  activeCategory: CategoryFilter;
  noticeDismissed: boolean;
  shellTheme: ShellThemeState;
  openMenu: () => void;
  toggleMenu: () => void;
  goToMenuCollection: () => void;
  goToMenuCategory: (category: CategoryId) => void;
  goBackMenuLevel: () => void;
  openCart: () => void;
  toggleCart: () => void;
  openDemoNotice: () => void;
  closeOverlays: () => void;
  setActiveCategory: (category: CategoryFilter) => void;
  dismissNotice: () => void;
  setShellTheme: (theme: ShellThemeState) => void;
  resetShellTheme: () => void;
}

const UiContext = createContext<UiContextValue | null>(null);

export interface UiProviderProps {
  children: ReactNode;
  initialState?: Partial<UiState>;
}

export function UiProvider({ children, initialState }: UiProviderProps) {
  const [state, dispatch] = useReducer(uiReducer, initialState, createInitialUiState);

  const openMenu = useCallback(() => dispatch({ type: 'OPEN_MENU' }), []);
  const toggleMenu = useCallback(() => dispatch({ type: 'TOGGLE_MENU' }), []);
  const goToMenuCollection = useCallback(
    () => dispatch({ type: 'MENU_GO_COLLECTION' }),
    [],
  );
  const goToMenuCategory = useCallback(
    (category: CategoryId) => dispatch({ type: 'MENU_GO_CATEGORY', category }),
    [],
  );
  const goBackMenuLevel = useCallback(() => dispatch({ type: 'MENU_GO_BACK' }), []);
  const openCart = useCallback(() => dispatch({ type: 'OPEN_CART' }), []);
  const toggleCart = useCallback(() => dispatch({ type: 'TOGGLE_CART' }), []);
  const openDemoNotice = useCallback(() => dispatch({ type: 'OPEN_DEMO_NOTICE' }), []);
  const closeOverlays = useCallback(() => dispatch({ type: 'CLOSE_OVERLAYS' }), []);
  const setActiveCategory = useCallback(
    (category: CategoryFilter) => dispatch({ type: 'SET_ACTIVE_CATEGORY', category }),
    [],
  );
  const dismissNotice = useCallback(() => {
    persistNoticeDismissed();
    dispatch({ type: 'DISMISS_NOTICE' });
  }, []);
  const setShellTheme = useCallback(
    (theme: ShellThemeState) => dispatch({ type: 'SET_SHELL_THEME', theme }),
    [],
  );
  const resetShellTheme = useCallback(() => dispatch({ type: 'RESET_SHELL_THEME' }), []);

  const value = useMemo<UiContextValue>(
    () => ({
      activeOverlay: state.activeOverlay,
      isMenuOpen: state.activeOverlay === 'menu',
      isCartOpen: state.activeOverlay === 'cart',
      isDemoNoticeOpen: state.activeOverlay === 'demo-notice',
      menuLevel: state.menuLevel,
      menuCategory: state.menuCategory,
      menuDirection: state.menuDirection,
      activeCategory: state.activeCategory,
      noticeDismissed: state.noticeDismissed,
      shellTheme: state.shellTheme,
      openMenu,
      toggleMenu,
      goToMenuCollection,
      goToMenuCategory,
      goBackMenuLevel,
      openCart,
      toggleCart,
      openDemoNotice,
      closeOverlays,
      setActiveCategory,
      dismissNotice,
      setShellTheme,
      resetShellTheme,
    }),
    [
      state,
      openMenu,
      toggleMenu,
      goToMenuCollection,
      goToMenuCategory,
      goBackMenuLevel,
      openCart,
      toggleCart,
      openDemoNotice,
      closeOverlays,
      setActiveCategory,
      dismissNotice,
      setShellTheme,
      resetShellTheme,
    ],
  );

  return <UiContext value={value}>{children}</UiContext>;
}

export function useUi(): UiContextValue {
  const context = useContext(UiContext);
  if (!context) {
    throw new Error('useUi must be used within a UiProvider.');
  }
  return context;
}
