import React, { useState, useEffect } from 'react';
import { useContent } from '../context/ContentContext';

interface EditableSliderProps {
  id: string; // Base ID for the slider configuration (count)
  renderSlide: (index: number, isActive: boolean) => React.ReactNode;
  autoPlayInterval?: number;
}

export const EditableSlider: React.FC<EditableSliderProps> = ({
  id,
  renderSlide,
  autoPlayInterval = 6000
}) => {
  const { content, updateContent, isEditMode, registerContent } = useContent();
  const countKey = `${id}_count`;
  const count = parseInt(content[countKey] || '1', 10);
  
  // Register default count
  useEffect(() => {
    registerContent(countKey, '1');
  }, [countKey, registerContent]);

  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto-play
  useEffect(() => {
    if (isEditMode) return;
    if (count <= 1) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % count);
    }, autoPlayInterval);

    return () => clearInterval(interval);
  }, [count, autoPlayInterval, isEditMode]);

  const handleAddSlide = () => {
    updateContent(countKey, (count + 1).toString());
    // Give time for state update then switch
    setTimeout(() => setCurrentIndex(count), 50); 
  };

  const handleRemoveLastSlide = () => {
    if (count <= 1) {
        alert("En az bir slayt olmalıdır.");
        return;
    }
    if (confirm('Son eklenen slaytı silmek istediğinize emin misiniz?')) {
        updateContent(countKey, (count - 1).toString());
        if (currentIndex >= count - 1) {
            setCurrentIndex(count - 2);
        }
    }
  };

  const nextSlide = () => setCurrentIndex((prev) => (prev + 1) % count);
  const prevSlide = () => setCurrentIndex((prev) => (prev - 1 + count) % count);

  return (
    <div className="relative w-full h-full group/slider">
       {/* Slides */}
       {Array.from({ length: count }).map((_, index) => (
         <div 
            key={index} 
            className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out ${index === currentIndex ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'}`}
         >
            {renderSlide(index, index === currentIndex)}
         </div>
       ))}

       {/* View Mode Navigation */}
       {!isEditMode && count > 1 && (
         <>
           <button onClick={prevSlide} className="absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-white/10 hover:bg-white/20 text-white p-2 rounded-full backdrop-blur-sm opacity-0 group-hover/slider:opacity-100 transition-opacity">
             <span className="material-symbols-outlined">chevron_left</span>
           </button>
           <button onClick={nextSlide} className="absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-white/10 hover:bg-white/20 text-white p-2 rounded-full backdrop-blur-sm opacity-0 group-hover/slider:opacity-100 transition-opacity">
             <span className="material-symbols-outlined">chevron_right</span>
           </button>
           <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex gap-2">
             {Array.from({ length: count }).map((_, idx) => (
               <button 
                 key={idx} 
                 onClick={() => setCurrentIndex(idx)}
                 className={`h-1.5 rounded-full transition-all duration-300 ${idx === currentIndex ? 'bg-primary w-8' : 'bg-white/50 w-2 hover:bg-white'}`}
               />
             ))}
           </div>
         </>
       )}

       {/* Edit Mode Controls */}
       {isEditMode && (
         <div className="absolute bottom-4 left-4 z-[60] flex flex-col gap-2 items-start animate-fade-in">
            <div className="bg-black/80 text-white p-2 rounded-lg backdrop-blur-md border border-white/20 shadow-xl flex items-center gap-3">
               <span className="text-xs font-bold whitespace-nowrap pl-2">Slayt {currentIndex + 1} / {count}</span>
               <div className="flex gap-1">
                   <button onClick={prevSlide} className="p-1 hover:bg-white/20 rounded"><span className="material-symbols-outlined text-sm">chevron_left</span></button>
                   <button onClick={nextSlide} className="p-1 hover:bg-white/20 rounded"><span className="material-symbols-outlined text-sm">chevron_right</span></button>
               </div>
               <div className="w-px h-4 bg-white/20 mx-1"></div>
               <button onClick={handleAddSlide} className="flex items-center gap-1 text-xs font-bold bg-green-600 px-3 py-1.5 rounded hover:bg-green-700 transition-colors">
                   <span className="material-symbols-outlined text-sm">add</span> Ekle
               </button>
               {count > 1 && (
                   <button onClick={handleRemoveLastSlide} className="flex items-center gap-1 text-xs font-bold bg-red-600 px-2 py-1.5 rounded hover:bg-red-700 transition-colors" title="Son Slaytı Sil">
                       <span className="material-symbols-outlined text-sm">delete</span>
                   </button>
               )}
            </div>
         </div>
       )}
    </div>
  );
}
