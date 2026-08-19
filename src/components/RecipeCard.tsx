import { useState, useRef, useEffect } from 'react';
import type { Recipe } from '../types';
import { StarRating } from './StarRating';

interface RecipeCardProps {
  recipe: Recipe;
  isFavorite: boolean;
  rating: number;
  onToggleFavorite: () => void;
  onDelete?: () => void;
  onClick: () => void;
}

export function RecipeCard({ recipe, isFavorite, rating, onToggleFavorite, onDelete, onClick }: RecipeCardProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    if (menuOpen) document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, [menuOpen]);

  return (
    <div className="group bg-surface-container-lowest border border-outline-variant rounded-lg overflow-hidden flex flex-col hover:shadow-[0_10px_15px_-3px_rgb(0_0_0_/_0.1)] transition-shadow duration-300 cursor-pointer" onClick={onClick}>
      <div className="relative h-48 w-full bg-surface-container">
        <img className="w-full h-full object-cover" src={recipe.image} alt={recipe.title} />
        <div className="absolute top-3 left-3 flex gap-2">
          {recipe.isCustom && (
            <span className="bg-primary/90 text-on-primary font-label-caps text-label-caps px-2.5 py-1 rounded-full backdrop-blur-sm border border-primary-fixed/20 shadow-sm flex items-center gap-1">
              <span className="material-symbols-outlined text-[14px]">person</span>
              User Created
            </span>
          )}
        </div>
        <div className="absolute top-3 right-3 flex gap-2" ref={menuRef} onClick={e => e.stopPropagation()}>
          <button 
            onClick={onToggleFavorite}
            className={`p-1.5 rounded-full backdrop-blur-sm transition-colors shadow-sm ${isFavorite ? 'bg-primary text-on-primary' : 'bg-surface-container-lowest/80 text-on-surface hover:bg-surface-container-lowest'}`}
          >
            <span className="material-symbols-outlined text-[20px]" style={isFavorite ? { fontVariationSettings: "'FILL' 1" } : {}}>favorite</span>
          </button>
          
          <button 
            className="bg-surface-container-lowest/80 text-on-surface p-1.5 rounded-full backdrop-blur-sm hover:bg-surface-container-lowest transition-colors shadow-sm relative"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span className="material-symbols-outlined text-[20px]">more_vert</span>
          </button>
          
          {menuOpen && (
            <div className="absolute right-0 mt-10 w-48 bg-surface-container-lowest border border-outline-variant rounded-lg shadow-[0_10px_15px_-3px_rgb(0_0_0_/_0.1)] py-1 z-10">
              <button 
                onClick={(e) => { e.stopPropagation(); setMenuOpen(false); onClick(); }}
                className="w-full text-left px-4 py-2 font-body-sm text-body-sm text-on-surface hover:bg-surface-container flex items-center gap-2"
              >
                <span className="material-symbols-outlined text-[18px]">visibility</span> View
              </button>
              {recipe.isCustom && onDelete && (
                <button 
                  onClick={(e) => { e.stopPropagation(); setMenuOpen(false); onDelete(); }}
                  className="w-full text-left px-4 py-2 font-body-sm text-body-sm text-error hover:bg-error-container flex items-center gap-2"
                >
                  <span className="material-symbols-outlined text-[18px]">delete</span> Delete
                </button>
              )}
            </div>
          )}
        </div>
      </div>
      <div className="p-padding-card flex-1 flex flex-col justify-between">
        <div>
          <div className="flex justify-between items-start mb-2">
            <h3 className="font-h3 text-h3 font-semibold text-on-surface line-clamp-1">{recipe.title}</h3>
          </div>
          
          <div className="flex gap-4 mb-4">
            <div className="flex items-center gap-1.5 text-on-surface-variant bg-surface-variant px-2.5 py-1 rounded-full">
              <span className="material-symbols-outlined text-[16px]">schedule</span>
              <span className="font-label-caps text-label-caps">{recipe.cookingTime}</span>
            </div>
            <div className="flex items-center gap-1.5 text-on-surface-variant bg-surface-variant px-2.5 py-1 rounded-full">
              <span className="material-symbols-outlined text-[16px]">restaurant</span>
              <span className="font-label-caps text-label-caps">{recipe.servings} Servings</span>
            </div>
          </div>
          
          <div className="mb-4">
            <StarRating rating={rating} readonly={true} />
          </div>
        </div>
        <div className="mt-auto flex items-center gap-4 text-on-surface-variant font-body-sm text-body-sm">
          <div className="flex items-center gap-1">
            <span className="material-symbols-outlined text-[16px]">restaurant_menu</span>
            <span>{recipe.category}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
