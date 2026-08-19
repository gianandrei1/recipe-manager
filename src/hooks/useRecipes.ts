import { useState, useEffect, useMemo, useCallback } from 'react';
import type { Recipe } from '../types';

export function useRecipes() {
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [customRecipes, setCustomRecipes] = useState<Recipe[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [ratings, setRatings] = useState<Record<string, number>>({});
  
  useEffect(() => {
    // Load default recipes
    fetch('/recipes.json')
      .then(res => res.json())
      .then(data => setRecipes(data))
      .catch(err => console.error("Failed to load recipes.json", err));
      
    // Load custom recipes and favorites
    const storedCustom = localStorage.getItem('customRecipes');
    if (storedCustom) {
      try {
        // oxlint-disable-next-line
        setCustomRecipes(JSON.parse(storedCustom));
      } catch {}
    }
    const storedFavorites = localStorage.getItem('favorites');
    if (storedFavorites) {
      try {
        setFavorites(JSON.parse(storedFavorites));
      } catch {}
    }
    const savedRatings = localStorage.getItem('ratings');
    if (savedRatings) {
      try { setRatings(JSON.parse(savedRatings)); } catch {}
    }
  }, []);
  
  useEffect(() => {
    localStorage.setItem('customRecipes', JSON.stringify(customRecipes));
  }, [customRecipes]);
  
  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites));
  }, [favorites]);
  
  useEffect(() => {
    localStorage.setItem('ratings', JSON.stringify(ratings));
  }, [ratings]);
  
  const addCustomRecipe = useCallback((recipe: Omit<Recipe, 'id' | 'isCustom'>) => {
    const newRecipe: Recipe = {
      ...recipe,
      id: `custom-${Date.now()}`,
      isCustom: true
    };
    setCustomRecipes(prev => [...prev, newRecipe]);
  }, []);
  
  const deleteCustomRecipe = useCallback((id: string) => {
    setCustomRecipes(prev => prev.filter(r => r.id !== id));
    setFavorites(prev => prev.filter(fId => fId !== id));
  }, []);
  
  const toggleFavorite = useCallback((id: string) => {
    setFavorites(prev => 
      prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]
    );
  }, []);
  
  const rateRecipe = useCallback((id: string, rating: number) => {
    setRatings(prev => ({
      ...prev,
      [id]: rating
    }));
  }, []);
  
  const allRecipes = useMemo(() => {
    return [...recipes, ...customRecipes];
  }, [recipes, customRecipes]);
  
  return {
    allRecipes,
    customRecipes,
    favorites,
    ratings,
    addCustomRecipe,
    deleteCustomRecipe,
    toggleFavorite,
    rateRecipe
  };
}
