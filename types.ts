export interface ContentState {
  [key: string]: string;
}

export interface LinkData {
  id: string;
  href: string;
}

export interface ImageData {
  id: string;
  src: string;
}

export interface AirtableConfig {
  apiKey: string;
  baseId: string;
  tableName: string;
}

export interface ContentContextType {
  content: ContentState;
  updateContent: (id: string, value: string) => void;
  registerContent: (id: string, value: string) => void;
  isEditMode: boolean;
  toggleEditMode: () => void;
  editingLink: LinkData | null;
  setEditingLink: (link: LinkData | null) => void;
  editingImage: ImageData | null;
  setEditingImage: (image: ImageData | null) => void;
  airtableConfig: AirtableConfig | null;
  setAirtableConfig: (config: AirtableConfig | null) => void;
  isSettingsOpen: boolean;
  setIsSettingsOpen: (isOpen: boolean) => void;
  isSyncing: boolean;
  testConnection: (config?: AirtableConfig) => Promise<boolean>;
  importContent: (config?: AirtableConfig) => Promise<number>;
  exportContent: (config?: AirtableConfig) => Promise<number>;
}
