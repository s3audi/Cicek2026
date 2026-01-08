import React, { useState, useEffect } from 'react';
import { useContent } from '../context/ContentContext';

export const LinkEditorModal: React.FC = () => {
  const { editingLink, setEditingLink, updateContent } = useContent();
  const [href, setHref] = useState('');

  useEffect(() => {
    if (editingLink) {
      setHref(editingLink.href);
    }
  }, [editingLink]);

  if (!editingLink) return null;

  const handleSave = () => {
    updateContent(editingLink.id, href);
    setEditingLink(null);
  };

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fade-in">
      <div className="bg-[#111418] rounded-xl shadow-2xl w-full max-w-md p-6 animate-scale-in border border-gray-800">
        <h3 className="text-xl font-bold mb-4 text-white">Link Düzenle</h3>
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-300 mb-1">URL / Hedef Link</label>
          <input 
            type="text" 
            value={href}
            onChange={(e) => setHref(e.target.value)}
            className="w-full rounded-lg border-gray-700 bg-gray-900 text-white focus:ring-primary focus:border-primary p-2.5 placeholder:text-gray-500"
            placeholder="https://... veya /sayfa-adi"
            autoFocus
          />
          <p className="text-xs text-gray-400 mt-2">Dış linkler için <strong>https://</strong> ile başlayın. Site içi sayfalar için <strong>/</strong> ile başlayın.</p>
        </div>
        <div className="flex justify-end gap-3 mt-6">
          <button 
            onClick={() => setEditingLink(null)}
            className="px-4 py-2 rounded-lg text-gray-300 hover:bg-gray-800 hover:text-white font-medium transition-colors"
          >
            İptal
          </button>
          <button 
            onClick={handleSave}
            className="px-4 py-2 rounded-lg bg-primary text-white hover:bg-blue-600 font-bold shadow-lg shadow-blue-500/30 transition-colors"
          >
            Kaydet
          </button>
        </div>
      </div>
    </div>
  );
};
