import React, { createContext, useContext, useState, useEffect, ReactNode, useCallback, useRef } from 'react';
import { ContentContextType, ContentState, LinkData, ImageData, AirtableConfig } from '../types';

const ContentContext = createContext<ContentContextType | undefined>(undefined);

export const useContent = () => {
  const context = useContext(ContentContext);
  if (!context) {
    throw new Error('useContent must be used within a ContentProvider');
  }
  return context;
};

interface ContentProviderProps {
  children: ReactNode;
}

export const ContentProvider: React.FC<ContentProviderProps> = ({ children }) => {
  // 1. Initialize Content from LocalStorage
  const [content, setContent] = useState<ContentState>(() => {
    try {
      const saved = localStorage.getItem('site_content');
      return saved ? JSON.parse(saved) : {};
    } catch (e) {
      console.error("Failed to load content from local storage", e);
      return {};
    }
  });

  // Registry to track default values of all components
  const registry = useRef<ContentState>({});

  const registerContent = useCallback((id: string, value: string) => {
    // We store the default value in the registry.
    registry.current[id] = value;
  }, []);

  // 2. Initialize Airtable Config from LocalStorage
  const [airtableConfig, setAirtableConfigState] = useState<AirtableConfig | null>(() => {
    try {
      const saved = localStorage.getItem('airtable_config');
      return saved ? JSON.parse(saved) : null;
    } catch (e) {
      return null;
    }
  });

  const [isEditMode, setIsEditMode] = useState(false);
  const [editingLink, setEditingLink] = useState<LinkData | null>(null);
  const [editingImage, setEditingImage] = useState<ImageData | null>(null);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);

  // Wrapper to save config to State and LocalStorage
  const setAirtableConfig = (config: AirtableConfig | null) => {
    setAirtableConfigState(config);
    if (config) {
      localStorage.setItem('airtable_config', JSON.stringify(config));
      // Trigger a fetch when config is set (auto-import)
      fetchFromAirtable(config).catch(err => console.error("Auto-sync failed:", err));
    } else {
      localStorage.removeItem('airtable_config');
    }
  };

  // Persist content to LocalStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('site_content', JSON.stringify(content));
  }, [content]);

  // --- AIRTABLE LOGIC ---

  const getAirtableError = async (response: Response) => {
      try {
          const text = await response.text();
          try {
              const json = JSON.parse(text);
              return json.error?.message || json.error || text;
          } catch {
              return text || response.statusText;
          }
      } catch {
          return response.statusText;
      }
  };

  const fetchFromAirtable = useCallback(async (config: AirtableConfig): Promise<number> => {
    if (!config.apiKey || !config.baseId || !config.tableName) return 0;
    setIsSyncing(true);
    
    try {
      let allRecords: any[] = [];
      let offset: string | undefined;
      const tableNameEncoded = encodeURIComponent(config.tableName.trim());
      const baseId = config.baseId.trim();
      const apiKey = config.apiKey.trim();

      // Handle pagination to get ALL records
      do {
        const url = `https://api.airtable.com/v0/${baseId}/${tableNameEncoded}${offset ? `?offset=${offset}` : ''}`;
        const response = await fetch(url, {
            headers: { Authorization: `Bearer ${apiKey}` }
        });
        
        if (!response.ok) {
           const errText = await getAirtableError(response);
           throw new Error(`Airtable Bağlantı Hatası: ${errText}`);
        }

        const data = await response.json();
        allRecords = [...allRecords, ...(data.records || [])];
        offset = data.offset;
      } while (offset);

      const airtableContent: ContentState = {};
      
      allRecords.forEach((record: any) => {
        const key = record.fields.key;
        const value = record.fields.value;
        if (key) {
          // If value is undefined in Airtable, treat as empty string
          airtableContent[key] = value === undefined ? "" : value;
        }
      });

      // Merge: Airtable takes precedence over local if key exists
      setContent(prev => ({
        ...prev,
        ...airtableContent
      }));

      return allRecords.length;

    } catch (error) {
      console.error("Error fetching from Airtable:", error);
      throw error;
    } finally {
      setIsSyncing(false);
    }
  }, []);

  const syncKeyToAirtable = async (id: string, value: string) => {
    if (!airtableConfig) return;
    setIsSyncing(true);

    try {
      const tableNameEncoded = encodeURIComponent(airtableConfig.tableName.trim());
      const baseId = airtableConfig.baseId.trim();
      const apiKey = airtableConfig.apiKey.trim();

      const filterFormula = encodeURIComponent(`{key} = '${id}'`);
      const searchUrl = `https://api.airtable.com/v0/${baseId}/${tableNameEncoded}?filterByFormula=${filterFormula}`;
      
      const searchRes = await fetch(searchUrl, {
        headers: { Authorization: `Bearer ${apiKey}` }
      });
      
      const searchData = await searchRes.json();
      
      if (searchData.records && searchData.records.length > 0) {
        const recordId = searchData.records[0].id;
        await fetch(`https://api.airtable.com/v0/${baseId}/${tableNameEncoded}/${recordId}`, {
          method: 'PATCH',
          headers: {
            Authorization: `Bearer ${apiKey}`,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            fields: { value: value }
          })
        });
      } else {
        await fetch(`https://api.airtable.com/v0/${baseId}/${tableNameEncoded}`, {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${apiKey}`,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            fields: { key: id, value: value }
          })
        });
      }
    } catch (e) {
      console.error("Failed to sync to Airtable", e);
    } finally {
      setIsSyncing(false);
    }
  };

  const testConnection = async (config?: AirtableConfig): Promise<boolean> => {
    const cfg = config || airtableConfig;
    if (!cfg || !cfg.apiKey || !cfg.baseId || !cfg.tableName) return false;
    
    setIsSyncing(true);
    try {
        const tableNameEncoded = encodeURIComponent(cfg.tableName.trim());
        const baseId = cfg.baseId.trim();
        const apiKey = cfg.apiKey.trim();

        const response = await fetch(`https://api.airtable.com/v0/${baseId}/${tableNameEncoded}?maxRecords=1`, {
            headers: { Authorization: `Bearer ${apiKey}` }
        });
        return response.ok;
    } catch { 
        return false; 
    } finally {
        setIsSyncing(false);
    }
  };

  const importContent = async (config?: AirtableConfig): Promise<number> => {
    const cfg = config || airtableConfig;
    if (cfg) {
        return await fetchFromAirtable(cfg);
    } else {
        throw new Error("Airtable ayarları bulunamadı.");
    }
  };

  const exportContent = async (config?: AirtableConfig): Promise<number> => {
    const cfg = config || airtableConfig;
    if (!cfg) throw new Error("Airtable ayarları bulunamadı.");

    setIsSyncing(true);
    
    try {
      const tableNameEncoded = encodeURIComponent(cfg.tableName.trim());
      const baseId = cfg.baseId.trim();
      const apiKey = cfg.apiKey.trim();

      // 1. Fetch all existing records to map Keys to IDs
      let records: any[] = [];
      let offset: string | undefined;
      
      do {
        const url = `https://api.airtable.com/v0/${baseId}/${tableNameEncoded}${offset ? `?offset=${offset}` : ''}`;
        const res = await fetch(url, { headers: { Authorization: `Bearer ${apiKey}` } });
        if(!res.ok) {
             const errText = await getAirtableError(res);
             throw new Error(`Okuma Hatası (${res.status}): ${errText}`);
        }
        const data = await res.json();
        // SAFEGUARD: data.records can be undefined if table is empty or permission denied
        records = [...records, ...(data.records || [])];
        offset = data.offset;
      } while(offset);

      const remoteMap = new Map();
      records.forEach((r: any) => {
          if (r.fields && r.fields.key) {
              remoteMap.set(r.fields.key, { id: r.id, value: r.fields.value });
          }
      });

      // 2. Prepare Batches
      // Merge defaults (registry) with overrides (content state)
      // Local edits override defaults
      const allContent = { ...registry.current, ...content };
      
      if (Object.keys(allContent).length === 0) {
          throw new Error("Dışa aktarılacak içerik bulunamadı (Registry boş).");
      }

      const createBatch: any[] = [];
      const updateBatch: any[] = [];

      for (const [key, value] of Object.entries(allContent)) {
          const remote = remoteMap.get(key);
          // Sanitization: Ensure value is string
          const val = value === null || value === undefined ? "" : String(value);
          
          if (remote) {
              // Only update if changed
              const remoteVal = remote.value === undefined ? "" : String(remote.value);
              if (remoteVal !== val) {
                  updateBatch.push({
                      id: remote.id,
                      fields: { value: val }
                  });
              }
          } else {
              // Create new
              createBatch.push({
                  fields: { key, value: val }
              });
          }
      }

      const totalItems = createBatch.length + updateBatch.length;
      if (totalItems === 0) return 0; // Nothing to change

      // 3. Process Batches Helper
      const processBatch = async (items: any[], method: 'POST' | 'PATCH') => {
          const chunkSize = 10; // Airtable max 10
          for (let i = 0; i < items.length; i += chunkSize) {
              const chunk = items.slice(i, i + chunkSize);
              const url = `https://api.airtable.com/v0/${baseId}/${tableNameEncoded}`;
              
              const res = await fetch(url, {
                  method: method,
                  headers: {
                    Authorization: `Bearer ${apiKey}`,
                    'Content-Type': 'application/json'
                  },
                  body: JSON.stringify({
                      records: chunk,
                      typecast: true
                  })
              });

              if (!res.ok) {
                  const errText = await getAirtableError(res);
                  
                  // Specific check for field size/type mismatch error
                  if ((errText.includes("value") || errText.includes("Field")) && errText.includes("cannot accept")) {
                    throw new Error("Veri hatası: Gönderilen içerik Airtable'daki 'value' alanı için çok büyük veya uygunsuz formatta. Eğer görsel yüklediyseniz, görsel boyutunu küçültün veya 'value' alanının 'Long Text' tipinde olduğundan emin olun.");
                  }

                  throw new Error(`Yazma Hatası (${method}): ${errText}`);
              }

              // Rate limit protection
              // Airtable is ~5 req/sec. 350ms delay is safe.
              await new Promise(r => setTimeout(r, 350)); 
          }
      };

      // Execute
      if (updateBatch.length > 0) await processBatch(updateBatch, 'PATCH');
      if (createBatch.length > 0) await processBatch(createBatch, 'POST');
      
      return totalItems;

    } catch (e) {
      console.error("Export failed", e);
      throw e;
    } finally {
      setIsSyncing(false);
    }
  };

  const updateContent = (id: string, value: string) => {
    setContent((prev) => ({
      ...prev,
      [id]: value,
    }));

    if (airtableConfig) {
      syncKeyToAirtable(id, value);
    }
  };

  const toggleEditMode = () => {
    setIsEditMode((prev) => !prev);
  };

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.ctrlKey && (event.key === 'e' || event.key === 'E')) {
        event.preventDefault();
        toggleEditMode();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return (
    <ContentContext.Provider value={{ 
      content, 
      updateContent, 
      registerContent,
      isEditMode, 
      toggleEditMode,
      editingLink,
      setEditingLink,
      editingImage,
      setEditingImage,
      airtableConfig,
      setAirtableConfig,
      isSettingsOpen,
      setIsSettingsOpen,
      isSyncing,
      testConnection,
      importContent,
      exportContent
    }}>
      {children}
      {isEditMode && (
        <div className="fixed bottom-4 right-4 z-[100] flex items-center gap-2 animate-fade-in">
          <button 
            onClick={() => setIsSettingsOpen(true)}
            className="bg-gray-800 hover:bg-gray-700 text-white p-2 rounded-full shadow-lg border border-gray-600 transition-colors"
            title="Ayarlar & Airtable"
          >
             <span className={`material-symbols-outlined ${isSyncing ? 'animate-spin' : ''}`}>
               {isSyncing ? 'sync' : 'settings'}
             </span>
          </button>
          <div className="bg-red-600 text-white px-4 py-2 rounded-full shadow-lg font-bold pointer-events-none">
            Edit Mode ON
          </div>
        </div>
      )}
    </ContentContext.Provider>
  );
};