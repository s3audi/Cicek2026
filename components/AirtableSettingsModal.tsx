import React, { useState, useEffect } from 'react';
import { useContent } from '../context/ContentContext';
import { AirtableConfig } from '../types';

export const AirtableSettingsModal: React.FC = () => {
  const { 
      isSettingsOpen, 
      setIsSettingsOpen, 
      airtableConfig, 
      setAirtableConfig, 
      isSyncing, 
      testConnection, 
      importContent, 
      exportContent 
  } = useContent();
  
  const [activeTab, setActiveTab] = useState<'settings' | 'sync'>('settings');
  const [formData, setFormData] = useState<AirtableConfig>({
    apiKey: '',
    baseId: '',
    tableName: 'Content'
  });
  const [testStatus, setTestStatus] = useState<'idle' | 'success' | 'error'>('idle');

  // Load config into form when modal opens or config changes
  useEffect(() => {
    if (airtableConfig) {
      setFormData(airtableConfig);
      // If config exists, user might want to sync, but let's stick to settings first unless we want smart switching
    } else {
        // If no config, definitely show settings
        setActiveTab('settings');
        // Pre-fill with defaults for easy testing if empty
        setFormData({
            apiKey: '', 
            baseId: '', 
            tableName: 'Content' 
        });
    }
  }, [airtableConfig, isSettingsOpen]);

  if (!isSettingsOpen) return null;

  const handleSave = () => {
    if (!formData.apiKey || !formData.baseId || !formData.tableName) {
        alert("Lütfen tüm alanları doldurunuz.");
        return;
    }
    setAirtableConfig(formData);
    setTestStatus('idle');
    alert("Ayarlar kaydedildi. Şimdi 'Veri Transferi' sekmesinden işlem yapabilirsiniz.");
    setActiveTab('sync');
  };

  const handleDisconnect = () => {
    if(confirm("Bağlantıyı kesmek istediğinize emin misiniz?")) {
        setAirtableConfig(null);
        setFormData({ 
            apiKey: '', 
            baseId: '', 
            tableName: 'Content' 
        });
        setTestStatus('idle');
        setActiveTab('settings');
    }
  };

  const handleTest = async () => {
    if (!formData.apiKey) {
        alert("Lütfen önce API Anahtarını girin.");
        return;
    }
    const success = await testConnection(formData);
    setTestStatus(success ? 'success' : 'error');
  };

  const handleImport = async () => {
    try {
        const count = await importContent();
        if (count === 0) {
            alert("Bağlantı başarılı ancak Airtable tablosunda hiç kayıt bulunamadı.\n\nSitenizdeki verileri göndermek için lütfen önce 'Dışa Aktar (Export)' yapınız.");
        } else {
            alert(`İçe aktarım tamamlandı. ${count} kayıt güncellendi.`);
        }
    } catch (e: any) {
        console.error(e);
        alert("İçe aktarım hatası:\n" + e.message);
    }
  };

  const handleExport = async () => {
    const msg = "Görüntülenen tüm içerik Airtable'a aktarılacak.\n\nNOT: API Anahtarınızın 'data.records:write' yetkisine sahip olduğundan emin olun.\n\nDevam etmek istiyor musunuz?";
    if (confirm(msg)) {
        try {
            const count = await exportContent();
            if (count === 0) {
                alert("Veriler zaten güncel. Aktarılacak yeni değişiklik bulunamadı.");
            } else {
                alert(`Dışa aktarım başarıyla tamamlandı. ${count} kayıt işlendi.`);
            }
        } catch (e: any) {
            console.error(e);
            alert("Dışa aktarım hatası:\n" + e.message + "\n\nLütfen Ayarlar sekmesindeki bilgileri ve API Yetkilerini kontrol edin.");
        }
    }
  };

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fade-in">
      <div className="bg-[#111418] rounded-xl shadow-2xl w-full max-w-md flex flex-col max-h-[90vh] animate-scale-in border border-gray-800">
        
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-gray-800">
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">cloud_sync</span>
                Airtable Entegrasyonu
            </h3>
            <button onClick={() => setIsSettingsOpen(false)} className="text-gray-400 hover:text-white">
                <span className="material-symbols-outlined">close</span>
            </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-gray-800">
            <button 
                onClick={() => setActiveTab('settings')}
                className={`flex-1 py-3 text-sm font-bold transition-colors relative ${activeTab === 'settings' ? 'text-white' : 'text-gray-500 hover:text-gray-300'}`}
            >
                Ayarlar
                {activeTab === 'settings' && <div className="absolute bottom-0 left-0 w-full h-0.5 bg-primary"></div>}
            </button>
            <button 
                onClick={() => setActiveTab('sync')}
                className={`flex-1 py-3 text-sm font-bold transition-colors relative ${activeTab === 'sync' ? 'text-white' : 'text-gray-500 hover:text-gray-300'}`}
            >
                Veri Transferi
                 {activeTab === 'sync' && <div className="absolute bottom-0 left-0 w-full h-0.5 bg-primary"></div>}
            </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto custom-scrollbar">
            
            {/* --- SETTINGS TAB --- */}
            {activeTab === 'settings' && (
                <div className="space-y-4 animate-fade-in">
                    <div className="bg-blue-900/20 border border-blue-900/50 p-3 rounded-lg text-xs text-blue-200">
                        <p className="font-bold mb-1">Airtable Tablo Yapılandırması:</p>
                        <ul className="list-disc pl-4 space-y-1">
                             <li><strong>key</strong>: Single line text</li>
                             <li><strong>value</strong>: <span className="text-red-300 font-bold underline">Long text</span> (Rich text kapalı olmalı)</li>
                        </ul>
                        <div className="mt-2 text-gray-400">
                            <strong>Önemli:</strong> Görsel yükleyebilmek için 'value' alanının <strong>Long text</strong> olması şarttır. Single line text en fazla 255 karaktere izin verir.
                        </div>
                    </div>

                    <div>
                        <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Personal Access Token</label>
                        <input 
                            type="password" 
                            value={formData.apiKey}
                            onChange={(e) => setFormData({...formData, apiKey: e.target.value})}
                            className="w-full rounded bg-gray-900 border-gray-700 text-white focus:ring-primary focus:border-primary text-sm p-2.5"
                            placeholder="pat..."
                        />
                    </div>
                    <div className="flex gap-4">
                        <div className="flex-1">
                            <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Base ID</label>
                            <input 
                                type="text" 
                                value={formData.baseId}
                                onChange={(e) => setFormData({...formData, baseId: e.target.value})}
                                className="w-full rounded bg-gray-900 border-gray-700 text-white focus:ring-primary focus:border-primary text-sm p-2.5"
                                placeholder="app..."
                            />
                        </div>
                        <div className="flex-1">
                            <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Tablo Adı</label>
                            <input 
                                type="text" 
                                value={formData.tableName}
                                onChange={(e) => setFormData({...formData, tableName: e.target.value})}
                                className="w-full rounded bg-gray-900 border-gray-700 text-white focus:ring-primary focus:border-primary text-sm p-2.5"
                                placeholder="Content"
                            />
                        </div>
                    </div>

                    <div className="flex items-center justify-between mt-2 pt-2">
                         <div className="flex items-center gap-2">
                             <button 
                                onClick={handleTest}
                                disabled={isSyncing || !formData.apiKey}
                                className="text-xs px-3 py-1.5 bg-gray-800 hover:bg-gray-700 text-gray-300 rounded border border-gray-700 transition-colors flex items-center gap-2"
                             >
                                {isSyncing ? <span className="material-symbols-outlined text-sm animate-spin">refresh</span> : <span className="material-symbols-outlined text-sm">wifi</span>}
                                Test Et
                             </button>
                             {testStatus === 'success' && <span className="text-green-500 text-xs font-bold flex items-center gap-1"><span className="material-symbols-outlined text-sm">check_circle</span> OK</span>}
                             {testStatus === 'error' && <span className="text-red-500 text-xs font-bold flex items-center gap-1"><span className="material-symbols-outlined text-sm">error</span> Hata</span>}
                         </div>

                         <div className="flex gap-2">
                            {airtableConfig && (
                                <button 
                                    onClick={handleDisconnect}
                                    className="px-3 py-1.5 rounded text-red-400 hover:bg-red-900/20 text-xs font-bold transition-colors"
                                >
                                    Sıfırla
                                </button>
                            )}
                            <button 
                                onClick={handleSave}
                                className="px-4 py-1.5 rounded bg-primary text-white hover:bg-blue-600 text-sm font-bold shadow-lg shadow-blue-500/30 transition-colors"
                            >
                                Kaydet
                            </button>
                         </div>
                    </div>
                </div>
            )}

            {/* --- SYNC TAB --- */}
            {activeTab === 'sync' && (
                <div className="space-y-6 animate-fade-in h-full flex flex-col">
                    {!airtableConfig ? (
                        <div className="flex flex-col items-center justify-center h-48 text-center text-gray-400 gap-3 border-2 border-dashed border-gray-800 rounded-xl">
                            <span className="material-symbols-outlined text-4xl opacity-50">settings_alert</span>
                            <p className="text-sm">Transfer yapabilmek için önce <br/><strong>Ayarlar</strong> sekmesinden bilgileri kaydedin.</p>
                            <button onClick={() => setActiveTab('settings')} className="text-primary text-sm font-bold hover:underline">Ayarlara Git</button>
                        </div>
                    ) : (
                        <>
                            <div className="bg-gray-900 rounded-lg p-4 border border-gray-800">
                                <h4 className="text-gray-400 text-xs font-bold uppercase mb-4 flex items-center gap-2">
                                    <span className="w-2 h-2 rounded-full bg-green-500"></span>
                                    Aktif Bağlantı
                                </h4>
                                <div className="grid grid-cols-2 gap-4 text-sm">
                                    <div>
                                        <span className="text-gray-500 block text-xs">Base ID</span>
                                        <span className="text-white font-mono">{airtableConfig.baseId}</span>
                                    </div>
                                    <div>
                                        <span className="text-gray-500 block text-xs">Tablo</span>
                                        <span className="text-white font-mono">{airtableConfig.tableName}</span>
                                    </div>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <button 
                                    onClick={handleImport}
                                    disabled={isSyncing}
                                    className="group relative overflow-hidden p-4 rounded-xl bg-gray-800 border border-gray-700 hover:border-primary hover:bg-gray-700 transition-all text-left flex flex-col gap-2"
                                >
                                    <span className="material-symbols-outlined text-3xl text-blue-400 group-hover:scale-110 transition-transform">download</span>
                                    <div>
                                        <span className="block text-white font-bold">İçe Aktar</span>
                                        <span className="block text-gray-500 text-xs">Airtable &rarr; Site</span>
                                    </div>
                                    {isSyncing && <div className="absolute inset-0 bg-black/50 flex items-center justify-center"><span className="material-symbols-outlined animate-spin text-white">sync</span></div>}
                                </button>

                                <button 
                                    onClick={handleExport}
                                    disabled={isSyncing}
                                    className="group relative overflow-hidden p-4 rounded-xl bg-gray-800 border border-gray-700 hover:border-green-500 hover:bg-gray-700 transition-all text-left flex flex-col gap-2"
                                >
                                    <span className="material-symbols-outlined text-3xl text-green-400 group-hover:scale-110 transition-transform">upload</span>
                                    <div>
                                        <span className="block text-white font-bold">Dışa Aktar</span>
                                        <span className="block text-gray-500 text-xs">Site &rarr; Airtable</span>
                                    </div>
                                     {isSyncing && <div className="absolute inset-0 bg-black/50 flex items-center justify-center"><span className="material-symbols-outlined animate-spin text-white">sync</span></div>}
                                </button>
                            </div>
                            
                            <p className="text-center text-xs text-gray-500 mt-auto">
                                * Dışa aktarma işlemi sitenizdeki tüm metin ve görselleri Airtable'a gönderir.
                            </p>
                        </>
                    )}
                </div>
            )}
        </div>
      </div>
    </div>
  );
};