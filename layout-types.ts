// Layout API Types
// TypeScript interfaces for layout management

export interface LayoutPreferences {
    id: string;
    userId: string;
    tenantId: string;
    sidebarCollapsed: boolean;
    sidebarWidth: number;
    theme: 'light' | 'dark' | 'auto';
    layoutType: 'default' | 'minimal' | 'expanded' | 'custom';
    chatEnabled: boolean;
    chatCollapsed: boolean;
    topbarUploadCollapsed: boolean;
    createdAt: Date;
    updatedAt: Date;
  }
  
  export interface ComponentState {
    id: string;
    userId: string;
    tenantId: string;
    componentId: string;
    componentType: 'sidebar' | 'topbar' | 'chat' | 'modal' | 'widget' | 'panel';
    state: Record<string, any>; // Flexible state object
    createdAt: Date;
    updatedAt: Date;
  }
  
  export interface NavigationItem {
    id: string;
    hasAccess: boolean;
    orderIndex: number;
  }
  
  export interface LayoutTemplate {
    id: string;
    name: string;
    description?: string;
    templateConfig: Record<string, any>;
    isDefault: boolean;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
  }
  
  export interface LayoutAsset {
    id: string;
    name: string;
    type: 'css' | 'js' | 'react-island' | 'image' | 'font';
    path: string;
    version?: string;
  }
  
  export interface NavigationFavorite {
    id: string;
    navigationItem: string;
    itemType: 'entity' | 'investment' | 'fund' | 'document' | 'page';
    itemId?: string;
    orderIndex: number;
  }
  
  // Request/Response DTOs
  export interface UpdateLayoutPreferencesRequest {
    sidebarCollapsed?: boolean;
    sidebarWidth?: number;
    theme?: 'light' | 'dark' | 'auto';
    layoutType?: 'default' | 'minimal' | 'expanded' | 'custom';
    chatEnabled?: boolean;
    chatCollapsed?: boolean;
    topbarUploadCollapsed?: boolean;
  }
  
  export interface UpdateComponentStateRequest {
    componentId: string;
    componentType: 'sidebar' | 'topbar' | 'chat' | 'modal' | 'widget' | 'panel';
    state: Record<string, any>;
  }
  
  export interface UpdateNavigationRequest {
    navigationItems: NavigationItem[];
  }
  
  export interface AddFavoriteRequest {
    navigationItem: string;
    itemType: 'entity' | 'investment' | 'fund' | 'document' | 'page';
    itemId?: string;
  }
  
  export interface LayoutConfigResponse {
    preferences: LayoutPreferences;
    componentStates: ComponentState[];
    navigation: NavigationItem[];
    favorites: NavigationFavorite[];
    assets: LayoutAsset[];
    template: LayoutTemplate;
  }
  
  // Error types
  export interface LayoutError {
    code: string;
    message: string;
    details?: Record<string, any>;
  }
  
  // Constants
  export const LAYOUT_COMPONENTS = {
    SIDEBAR: 'sidebar',
    TOPBAR: 'topbar',
    CHAT: 'chat',
    MODAL: 'modal',
    WIDGET: 'widget',
    PANEL: 'panel'
  } as const;
  
  export const NAVIGATION_ITEMS = {
    HOME: 'home',
    PORTFOLIOS: 'portfolios',
    INVESTMENTS: 'investments',
    DUE_DILIGENCE: 'due-diligence',
    TAX_DOCUMENTS: 'tax-documents',
    ANALYTICS: 'analytics',
    DOCUMENTS: 'documents',
    DATA: 'data',
    BROKERAGES: 'brokerages',
    SETTINGS: 'settings'
  } as const;
  
  export const LAYOUT_THEMES = {
    LIGHT: 'light',
    DARK: 'dark',
    AUTO: 'auto'
  } as const;
  
  export const LAYOUT_TYPES = {
    DEFAULT: 'default',
    MINIMAL: 'minimal',
    EXPANDED: 'expanded',
    CUSTOM: 'custom'
  } as const;
  