import { useState } from 'react';
import type { Recipe } from '../types';
import { StarRating } from './StarRating';

interface RecipeDetailsModalProps {
  recipe: Recipe;
  isFavorite: boolean;
  rating: number;
  onToggleFavorite: () => void;
  onRate: (rating: number) => void;
  onClose: () => void;
}

export function RecipeDetailsModal({ recipe, isFavorite, rating, onToggleFavorite, onRate, onClose }: RecipeDetailsModalProps) {
  const [currentServings, setCurrentServings] = useState(recipe.servings || 1);

  const handleServingChange = (delta: number) => {
    setCurrentServings(prev => Math.max(1, prev + delta));
  };

  const handleShare = () => {
    const text = `${recipe.title}\nPrep Time: ${recipe.cookingTime} | Yield: ${recipe.servings} Servings\n\nIngredients:\n${recipe.ingredients.map(ing => `- ${ing}`).join('\n')}\n\nInstructions:\n${recipe.instructions.map((inst, i) => `${i + 1}. ${inst}`).join('\n')}`;
    navigator.clipboard.writeText(text).then(() => {
      alert('Recipe copied to clipboard!');
    });
  };

  const scaleIngredient = (ingredient: string) => {
    if (currentServings === recipe.servings) return ingredient;
    const ratio = currentServings / (recipe.servings || 1);
    return ingredient.replace(/^([\d\s./]+)/, (match) => {
      const numStr = match.trim();
      let total = 0;
      const parts = numStr.split(' ');
      for (const part of parts) {
        if (part.includes('/')) {
          const [n, d] = part.split('/');
          if (n && d && !isNaN(Number(n)) && !isNaN(Number(d))) {
            total += Number(n) / Number(d);
          }
        } else if (!isNaN(Number(part))) {
          total += Number(part);
        }
      }
      if (total === 0) return match;
      return Number((total * ratio).toFixed(2)).toString() + ' ';
    });
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
      <div className="absolute inset-0 bg-surface-container-lowest/50 backdrop-blur-[8px]" onClick={onClose}></div>
      <div className="relative bg-surface-container-lowest border border-outline-variant rounded-xl shadow-[0_10px_15px_-3px_rgb(0_0_0_/_0.1)] w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col z-[101]">
        
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-10 bg-surface-container-lowest/80 text-on-surface p-1.5 rounded-full backdrop-blur-sm hover:bg-surface-container-lowest transition-colors shadow-sm"
        >
          <span className="material-symbols-outlined text-[20px]">close</span>
        </button>

        <div className="p-6 md:p-8 flex-1 overflow-y-auto">
          <div className="flex flex-col md:flex-row gap-8">
            
            <div className="w-full md:w-1/3">
              <div className="aspect-square rounded-xl overflow-hidden mb-6 border border-outline-variant">
                <img src={recipe.image} alt={recipe.title} className="w-full h-full object-cover" />
              </div>
              
              <div className="bg-surface-variant rounded-xl p-4 mb-6">
                <div className="flex justify-between items-center mb-4">
                  <span className="font-body-base text-on-surface-variant">Time</span>
                  <span className="font-h3 text-h3 text-on-surface">{recipe.cookingTime}</span>
                </div>
                <div className="flex justify-between items-center mb-4">
                  <span className="font-body-base text-on-surface-variant">Yield</span>
                  <div className="flex items-center gap-3 bg-surface-container-lowest rounded-full px-2 py-1 border border-outline-variant">
                    <button onClick={() => handleServingChange(-1)} className="w-6 h-6 flex items-center justify-center rounded-full hover:bg-surface-variant text-on-surface transition-colors" disabled={currentServings <= 1}>
                      <span className="material-symbols-outlined text-[16px]">remove</span>
                    </button>
                    <span className="font-h3 text-h3 text-on-surface min-w-[1ch] text-center">{currentServings}</span>
                    <button onClick={() => handleServingChange(1)} className="w-6 h-6 flex items-center justify-center rounded-full hover:bg-surface-variant text-on-surface transition-colors">
                      <span className="material-symbols-outlined text-[16px]">add</span>
                    </button>
                  </div>
                </div>
                <div className="pt-4 border-t border-outline-variant flex flex-col gap-2">
                  <span className="font-body-base text-on-surface-variant">My Rating</span>
                  <StarRating rating={rating} onRatingChange={onRate} />
                </div>
              </div>
            </div>

            <div className="flex-1">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h2 className="font-h2 text-h2 text-on-surface mb-2">{recipe.title}</h2>
                  <div className="flex flex-wrap items-center gap-4 text-on-surface-variant font-body-sm text-body-sm">
                    <div className="flex items-center gap-1">
                      <span className="material-symbols-outlined text-[16px]">restaurant_menu</span>
                      <span>{recipe.category}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button 
                    onClick={handleShare}
                    className="p-2 rounded-full border border-outline-variant bg-surface-container-lowest text-on-surface hover:bg-surface-container transition-colors shadow-sm"
                    title="Share Recipe"
                  >
                    <span className="material-symbols-outlined text-[24px]">share</span>
                  </button>
                  <button 
                    onClick={onToggleFavorite}
                    className={`p-2 rounded-full border transition-colors shadow-sm ${isFavorite ? 'bg-primary text-on-primary border-primary' : 'bg-surface-container-lowest text-on-surface border-outline-variant hover:bg-surface-container'}`}
                    title={isFavorite ? "Remove from Favorites" : "Add to Favorites"}
                  >
                    <span className="material-symbols-outlined text-[24px]" style={isFavorite ? { fontVariationSettings: "'FILL' 1" } : {}}>favorite</span>
                  </button>
                </div>
              </div>

              <div className="grid lg:grid-cols-2 gap-8 mt-8">
                <div>
                  <h3 className="font-h3 text-h3 text-on-surface mb-4">Ingredients</h3>
                  <ul className="space-y-2">
                    {recipe.ingredients.map((ing, i) => (
                      <li key={i} className="flex items-start gap-2 text-on-surface font-body-base text-body-base">
                        <span className="material-symbols-outlined text-primary text-[20px] mt-0.5">check_circle</span>
                        <span>{scaleIngredient(ing)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="font-h3 text-h3 text-on-surface mb-4">Instructions</h3>
                  <ol className="space-y-4">
                    {recipe.instructions.map((inst, i) => (
                      <li key={i} className="flex gap-3 text-on-surface font-body-base text-body-base">
                        <span className="font-bold text-primary flex-shrink-0 w-6 h-6 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center text-sm">{i + 1}</span>
                        <span className="pt-0.5">{inst}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
