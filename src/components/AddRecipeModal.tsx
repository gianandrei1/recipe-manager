import { useState } from 'react';
import type { Recipe } from '../types';

interface AddRecipeModalProps {
  onClose: () => void;
  onSave: (recipe: Omit<Recipe, 'id' | 'isCustom'>) => void;
}

export function AddRecipeModal({ onClose, onSave }: AddRecipeModalProps) {
  const [title, setTitle] = useState('');
  const [image, setImage] = useState('');
  const [category, setCategory] = useState('');
  const [cookingTime, setCookingTime] = useState('');
  const [servings, setServings] = useState(1);
  const [ingredients, setIngredients] = useState<string[]>(['']);
  const [instructions, setInstructions] = useState<string[]>(['']);
  
  const [error, setError] = useState('');

  const handleSave = () => {
    if (!title || !image || !category || !cookingTime || servings < 1) {
      setError('Please fill out all required fields.');
      return;
    }
    const filteredIngredients = ingredients.filter(i => i.trim() !== '');
    const filteredInstructions = instructions.filter(i => i.trim() !== '');
    
    if (filteredIngredients.length === 0 || filteredInstructions.length === 0) {
      setError('Please add at least one ingredient and one instruction.');
      return;
    }

    onSave({
      title,
      image,
      category,
      cookingTime,
      servings,
      ingredients: filteredIngredients,
      instructions: filteredInstructions,
    });
  };

  const updateArray = (setter: React.Dispatch<React.SetStateAction<string[]>>, index: number, value: string) => {
    setter(prev => {
      const next = [...prev];
      next[index] = value;
      return next;
    });
  };

  const addToArray = (setter: React.Dispatch<React.SetStateAction<string[]>>) => {
    setter(prev => [...prev, '']);
  };

  const removeFromArray = (setter: React.Dispatch<React.SetStateAction<string[]>>, index: number) => {
    setter(prev => prev.filter((_, i) => i !== index));
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
      <div className="absolute inset-0 bg-surface-container-lowest/50 backdrop-blur-[8px]" onClick={onClose}></div>
      <div className="relative bg-surface-container-lowest border border-outline-variant rounded-xl shadow-[0_10px_15px_-3px_rgb(0_0_0_/_0.1)] w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col z-[101]">
        
        <div className="p-6 border-b border-outline-variant flex justify-between items-center bg-surface-container">
          <h2 className="font-h2 text-h2 text-on-surface">Add New Recipe</h2>
          <button onClick={onClose} className="text-on-surface-variant hover:text-on-surface transition-colors">
            <span className="material-symbols-outlined text-[24px]">close</span>
          </button>
        </div>

        <div className="p-6 overflow-y-auto flex-1 space-y-6">
          {error && <div className="p-3 bg-error-container text-on-error-container rounded-lg text-sm">{error}</div>}
          
          <div className="space-y-4">
            <div>
              <label className="block font-label-caps text-label-caps text-on-surface-variant uppercase mb-2">Recipe Title *</label>
              <input type="text" value={title} onChange={e => setTitle(e.target.value)} className="w-full h-10 px-3 border border-outline rounded-lg bg-surface-container-lowest text-on-surface focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent" placeholder="E.g., Classic Lasagna" />
            </div>
            
            <div>
              <label className="block font-label-caps text-label-caps text-on-surface-variant uppercase mb-2">Recipe Image *</label>
              <input 
                type="file" 
                accept="image/*"
                onChange={handleImageChange} 
                className="w-full text-on-surface file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-primary-fixed-dim file:text-on-primary-fixed hover:file:bg-primary-fixed transition-colors cursor-pointer" 
              />
              {image && <img src={image} alt="Preview" className="mt-4 h-32 w-auto object-cover rounded-lg border border-outline-variant shadow-sm" />}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block font-label-caps text-label-caps text-on-surface-variant uppercase mb-2">Category *</label>
                <input type="text" value={category} onChange={e => setCategory(e.target.value)} className="w-full h-10 px-3 border border-outline rounded-lg bg-surface-container-lowest text-on-surface focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent" placeholder="Main, Dessert..." />
              </div>
              <div>
                <label className="block font-label-caps text-label-caps text-on-surface-variant uppercase mb-2">Cooking Time *</label>
                <input type="text" value={cookingTime} onChange={e => setCookingTime(e.target.value)} className="w-full h-10 px-3 border border-outline rounded-lg bg-surface-container-lowest text-on-surface focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent" placeholder="1h 30m" />
              </div>
              <div>
                <label className="block font-label-caps text-label-caps text-on-surface-variant uppercase mb-2">Servings *</label>
                <input type="number" min="1" value={servings} onChange={e => setServings(parseInt(e.target.value))} className="w-full h-10 px-3 border border-outline rounded-lg bg-surface-container-lowest text-on-surface focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent" />
              </div>
            </div>
            
            <div className="pt-4 border-t border-outline-variant">
              <label className="block font-label-caps text-label-caps text-on-surface-variant uppercase mb-2">Ingredients *</label>
              {ingredients.map((ing, idx) => (
                <div key={idx} className="flex gap-2 mb-2">
                  <input type="text" value={ing} onChange={e => updateArray(setIngredients, idx, e.target.value)} className="flex-1 h-10 px-3 border border-outline rounded-lg bg-surface-container-lowest text-on-surface focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent" placeholder={`Ingredient ${idx + 1}`} />
                  <button onClick={() => removeFromArray(setIngredients, idx)} className="px-3 text-on-surface-variant hover:text-error transition-colors">
                    <span className="material-symbols-outlined">delete</span>
                  </button>
                </div>
              ))}
              <button onClick={() => addToArray(setIngredients)} className="text-primary font-label-caps text-label-caps uppercase hover:underline mt-2">+ Add Ingredient</button>
            </div>

            <div className="pt-4 border-t border-outline-variant">
              <label className="block font-label-caps text-label-caps text-on-surface-variant uppercase mb-2">Instructions *</label>
              {instructions.map((inst, idx) => (
                <div key={idx} className="flex gap-2 mb-2">
                  <textarea value={inst} onChange={e => updateArray(setInstructions, idx, e.target.value)} className="flex-1 min-h-[40px] p-3 border border-outline rounded-lg bg-surface-container-lowest text-on-surface focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent" placeholder={`Step ${idx + 1}`} />
                  <button onClick={() => removeFromArray(setInstructions, idx)} className="px-3 text-on-surface-variant hover:text-error transition-colors">
                    <span className="material-symbols-outlined">delete</span>
                  </button>
                </div>
              ))}
              <button onClick={() => addToArray(setInstructions)} className="text-primary font-label-caps text-label-caps uppercase hover:underline mt-2">+ Add Step</button>
            </div>
          </div>
        </div>

        <div className="p-6 border-t border-outline-variant bg-surface-container-lowest flex justify-end gap-3">
          <button onClick={onClose} className="px-6 py-2.5 rounded-lg font-semibold text-on-surface hover:bg-surface-container transition-colors">Cancel</button>
          <button onClick={handleSave} className="px-6 py-2.5 rounded-lg font-semibold bg-primary text-on-primary hover:opacity-90 transition-opacity">Save Recipe</button>
        </div>

      </div>
    </div>
  );
}
