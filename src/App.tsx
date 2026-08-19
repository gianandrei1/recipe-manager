import { useState, useMemo } from 'react';
import { useRecipes } from './hooks/useRecipes';
import { Sidebar } from './components/Sidebar';
import { MobileHeader } from './components/MobileHeader';
import { RecipeCard } from './components/RecipeCard';
import { RecipeDetailsModal } from './components/RecipeDetailsModal';
import { AddRecipeModal } from './components/AddRecipeModal';
import type { Recipe } from './types';

type Tab = 'all' | 'favorites' | 'custom' | 'categories';

function App() {
  const { allRecipes, customRecipes, favorites, ratings, addCustomRecipe, deleteCustomRecipe, toggleFavorite, rateRecipe } = useRecipes();
  const [activeTab, setActiveTab] = useState<Tab>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  
  const [toast, setToast] = useState<{message: string, type: 'success' | 'error'} | null>(null);

  const showToast = (message: string, type: 'success' | 'error' = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const filteredRecipes = useMemo(() => {
    let baseList = allRecipes;
    
    if (activeTab === 'favorites') {
      baseList = allRecipes.filter(r => favorites.includes(r.id));
    } else if (activeTab === 'custom') {
      baseList = customRecipes;
    } else if (activeTab === 'categories') {
      baseList = [...allRecipes].sort((a, b) => a.category.localeCompare(b.category));
    }
    
    if (selectedCategory && activeTab !== 'categories') {
      baseList = baseList.filter(r => r.category === selectedCategory);
    }
    
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      baseList = baseList.filter(r => 
        r.title.toLowerCase().includes(q) || 
        r.ingredients.some(i => i.toLowerCase().includes(q))
      );
    }
    
    return baseList;
  }, [allRecipes, customRecipes, favorites, activeTab, searchQuery, selectedCategory]);

  const categories = useMemo(() => {
    return Array.from(new Set(allRecipes.map(r => r.category))).sort();
  }, [allRecipes]);

  const getPageTitle = () => {
    switch (activeTab) {
      case 'all': return 'Categories';
      case 'favorites': return 'Favorites';
      case 'custom': return 'My Recipes';
      case 'categories': return 'All Recipes';
    }
  };
  
  const getPageDescription = () => {
    switch (activeTab) {
      case 'all': return 'Discover all available recipes.';
      case 'favorites': return 'Your favorite recipes, saved for later.';
      case 'custom': return 'Manage recipes you\'ve created.';
      case 'categories': return 'Browse recipes by their categories.';
    }
  };

  const handleDelete = (recipe: Recipe) => {
    if (!recipe.isCustom) return;
    if (confirm('Are you sure you want to delete this custom recipe?')) {
      deleteCustomRecipe(recipe.id);
      showToast('Recipe deleted successfully');
      if (selectedRecipe?.id === recipe.id) setSelectedRecipe(null);
    }
  };

  return (
    <div className="flex w-full min-h-screen bg-background text-on-surface transition-colors duration-300">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} onAddClick={() => setIsAddModalOpen(true)} />
      
      <div className="flex-1 lg:ml-64 flex flex-col min-w-0">
        <MobileHeader />
        
        <div className="px-6 py-8 md:px-10 md:py-12 border-b border-outline-variant bg-surface-container-lowest">
          <div className="max-w-container-max mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="font-h1 text-h1 text-on-surface mb-2">{getPageTitle()}</h1>
              <p className="font-body-base text-body-base text-on-surface-variant">{getPageDescription()}</p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center w-full md:w-auto">
              <div className="relative w-full sm:w-64">
                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-[20px]">search</span>
                <input 
                  type="text" 
                  placeholder="Search recipes or ingredients..." 
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  className="w-full h-10 pl-10 pr-4 bg-surface-container border border-outline-variant rounded-lg text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-shadow"
                />
              </div>
              
              <button 
                onClick={() => setIsAddModalOpen(true)}
                className="flex items-center justify-center gap-2 bg-primary-container text-on-primary-container py-2.5 px-6 rounded-lg font-semibold hover:opacity-90 transition-opacity shadow-sm w-full sm:w-auto flex-shrink-0"
              >
                <span className="material-symbols-outlined text-[20px]">add</span>
                Add Recipe
              </button>
            </div>
          </div>
        </div>

        <div className="flex-1 p-6 md:p-10 max-w-container-max mx-auto w-full">
          {activeTab === 'all' && categories.length > 0 && (
            <div className="flex gap-2 overflow-x-auto pb-4 mb-4 scrollbar-hide">
              <button 
                onClick={() => setSelectedCategory(null)}
                className={`flex-shrink-0 px-4 py-1.5 rounded-full font-label-caps text-label-caps transition-colors ${
                  selectedCategory === null 
                    ? 'bg-on-surface text-surface-container-lowest' 
                    : 'bg-surface-variant text-on-surface-variant hover:bg-surface-dim'
                }`}
              >
                ALL
              </button>
              {categories.map(cat => (
                <button 
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`flex-shrink-0 px-4 py-1.5 rounded-full font-label-caps text-label-caps transition-colors ${
                    selectedCategory === cat 
                      ? 'bg-on-surface text-surface-container-lowest' 
                      : 'bg-surface-variant text-on-surface-variant hover:bg-surface-dim'
                  }`}
                >
                  {cat.toUpperCase()}
                </button>
              ))}
            </div>
          )}

          {filteredRecipes.length === 0 ? (
            <div className="text-center py-20">
              <span className="material-symbols-outlined text-6xl text-on-surface-variant mb-4">search_off</span>
              <h3 className="font-h3 text-h3 text-on-surface mb-2">No recipes found</h3>
              <p className="font-body-base text-on-surface-variant">Try adjusting your search or add a new recipe.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredRecipes.map(recipe => (
                <RecipeCard 
                  key={recipe.id}
                  recipe={recipe}
                  isFavorite={favorites.includes(recipe.id)}
                  rating={ratings[recipe.id] || 0}
                  onToggleFavorite={() => toggleFavorite(recipe.id)}
                  onDelete={recipe.isCustom ? () => handleDelete(recipe) : undefined}
                  onClick={() => setSelectedRecipe(recipe)}
                />
              ))}
            </div>
          )}
        </div>
        
        <footer className="bg-surface-container-lowest border-t border-outline-variant w-full py-8 px-6 mt-auto flex flex-col md:flex-row justify-between items-center gap-4 z-10">
          <div className="flex flex-col items-center md:items-start gap-1">
            <span className="font-h3 text-h3 font-bold text-primary">RecipeBox</span>
      
          </div>
          
        </footer>
      </div>

      {selectedRecipe && (
        <RecipeDetailsModal
          recipe={selectedRecipe}
          isFavorite={favorites.includes(selectedRecipe.id)}
          rating={ratings[selectedRecipe.id] || 0}
          onToggleFavorite={() => toggleFavorite(selectedRecipe.id)}
          onRate={(rating) => rateRecipe(selectedRecipe.id, rating)}
          onClose={() => setSelectedRecipe(null)}
        />
      )}

      {isAddModalOpen && (
        <AddRecipeModal
          onClose={() => setIsAddModalOpen(false)}
          onSave={(recipe) => {
            addCustomRecipe(recipe);
            setIsAddModalOpen(false);
            showToast('Recipe added successfully!');
          }}
        />
      )}
      
      {toast && (
        <div className={`fixed bottom-6 right-6 px-6 py-3 rounded-lg shadow-lg text-white font-semibold z-[200] transition-opacity ${toast.type === 'success' ? 'bg-green-600' : 'bg-red-600'}`}>
          {toast.message}
        </div>
      )}
    </div>
  );
}

export default App;
