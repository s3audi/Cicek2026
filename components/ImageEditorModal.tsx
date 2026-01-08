import React, { useState, useEffect, useRef } from 'react';
import { useContent } from '../context/ContentContext';

export const ImageEditorModal: React.FC = () => {
  const { editingImage, setEditingImage, updateContent } = useContent();
  const [src, setSrc] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (editingImage) {
      setSrc(editingImage.src);
    }
  }, [editingImage]);

  if (!editingImage) return null;

  const handleSave = () => {
    updateContent(editingImage.id, src);
    setEditingImage(null);
  };

  const handleRandom = () => {
    const randomId = Math.floor(Math.random() * 1000);
    setSrc(`https://picsum.photos/seed/${randomId}/1920/1080`);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setIsProcessing(true);
      const reader = new FileReader();
      reader.onload = (event) => {
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement('canvas');
          let width = img.width;
          let height = img.height;
          
          // Aggressive resizing to fit Airtable's 100k char limit for Long Text
          // We target roughly < 100kb base64 string
          const MAX_WIDTH = 1000;
          const MAX_HEIGHT = 1000;

          if (width > height) {
            if (width > MAX_WIDTH) {
              height *= MAX_WIDTH / width;
              width = MAX_WIDTH;
            }
          } else {
            if (height > MAX_HEIGHT) {
              width *= MAX_HEIGHT / height;
              height = MAX_HEIGHT;
            }
          }

          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          if (ctx) {
            ctx.drawImage(img, 0, 0, width, height);
            // 0.6 quality JPEG to reduce size significantly
            const dataUrl = canvas.toDataURL('image/jpeg', 0.6);
            
            if (dataUrl.length > 100000) {
                 alert(`Uyarı: Görsel boyutu (${Math.round(dataUrl.length / 1024)} KB) Airtable metin alanı limitini (yaklaşık 100 KB) aşıyor olabilir. Eğer kayıt sırasında hata alırsanız lütfen görsel linki kullanmayı deneyin.`);
            }
            setSrc(dataUrl);
          }
          setIsProcessing(false);
        };
        img.onerror = () => {
            alert("Görsel işlenirken bir hata oluştu.");
            setIsProcessing(false);
        }
        img.src = event.target?.result as string;
      };
      reader.readAsDataURL(file);
    }
  };

  const triggerFileUpload = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fade-in">
      <div className="bg-[#111418] rounded-xl shadow-2xl w-full max-w-lg p-6 animate-scale-in border border-gray-800">
        <h3 className="text-xl font-bold mb-4 text-white">Görsel Düzenle</h3>
        
        <div className="mb-6 space-y-4">
            <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Görsel URL</label>
                <input 
                    type="text" 
                    value={src}
                    onChange={(e) => setSrc(e.target.value)}
                    className="w-full rounded-lg border-gray-700 bg-gray-900 text-white focus:ring-primary focus:border-primary p-2.5 placeholder:text-gray-500"
                    placeholder="https://..."
                />
            </div>

            <div className="flex gap-3">
                <button 
                    onClick={handleRandom}
                    disabled={isProcessing}
                    className="flex-1 py-2.5 px-4 rounded-lg bg-gray-800 border border-gray-700 text-white hover:bg-gray-700 transition-colors flex items-center justify-center gap-2 text-sm font-medium disabled:opacity-50"
                >
                    <span className="material-symbols-outlined text-lg">shuffle</span>
                    Rastgele
                </button>
                <button 
                    onClick={triggerFileUpload}
                    disabled={isProcessing}
                    className="flex-1 py-2.5 px-4 rounded-lg bg-gray-800 border border-gray-700 text-white hover:bg-gray-700 transition-colors flex items-center justify-center gap-2 text-sm font-medium disabled:opacity-50"
                >
                    {isProcessing ? (
                         <span className="material-symbols-outlined text-lg animate-spin">sync</span>
                    ) : (
                        <span className="material-symbols-outlined text-lg">upload_file</span>
                    )}
                    {isProcessing ? 'İşleniyor...' : 'Bilgisayardan'}
                </button>
                <input 
                    type="file" 
                    ref={fileInputRef} 
                    onChange={handleFileUpload} 
                    accept="image/*" 
                    className="hidden" 
                />
            </div>
        </div>

        {/* Preview */}
        {src && (
            <div className="mb-6 rounded-lg overflow-hidden border border-gray-700 h-48 bg-black/50 flex items-center justify-center relative">
                <img src={src} alt="Preview" className="w-full h-full object-cover" />
                <div className="absolute bottom-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded">Önizleme</div>
            </div>
        )}

        <div className="flex justify-end gap-3 pt-2 border-t border-gray-800">
          <button 
            onClick={() => setEditingImage(null)}
            className="px-4 py-2 rounded-lg text-gray-300 hover:bg-gray-800 hover:text-white font-medium transition-colors"
          >
            İptal
          </button>
          <button 
            onClick={handleSave}
            disabled={isProcessing}
            className="px-6 py-2 rounded-lg bg-primary text-white hover:bg-blue-600 font-bold shadow-lg shadow-blue-500/30 transition-colors disabled:opacity-50"
          >
            Kaydet
          </button>
        </div>
      </div>
    </div>
  );
};