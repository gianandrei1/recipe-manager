type Tab = 'all' | 'favorites' | 'custom' | 'categories';

interface SidebarProps {
  activeTab: Tab;
  setActiveTab: (tab: Tab) => void;
  onAddClick: () => void;
}

export function Sidebar({ activeTab, setActiveTab, onAddClick }: SidebarProps) {
  return (
    <aside className="bg-surface-container-lowest border-r border-outline-variant hidden lg:flex flex-col fixed left-0 top-0 h-full p-4 w-64 z-50">
      <div className="flex items-center gap-3 mb-8 px-2">
        <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>restaurant</span>
        <span className="font-h2 text-h2 font-bold text-primary tracking-tight">RecipeBox</span>
      </div>
      <div className="px-2 mb-6">
        <p className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-wider">GIAN ANDREI GELAY</p>
      </div>
      <nav className="flex-1 flex flex-col gap-2">
        <button
          onClick={() => setActiveTab('all')}
          className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors text-left ${activeTab === 'all' ? 'text-primary bg-primary-fixed-dim/20 font-semibold' : 'text-on-surface-variant hover:bg-surface-container'}`}
        >
          <span className="material-symbols-outlined" style={activeTab === 'all' ? { fontVariationSettings: "'FILL' 1" } : {}}>receipt_long</span>
          <span className="font-body-base text-body-base">Categories</span>
        </button>
        <button
          onClick={() => setActiveTab('favorites')}
          className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors text-left ${activeTab === 'favorites' ? 'text-primary bg-primary-fixed-dim/20 font-semibold' : 'text-on-surface-variant hover:bg-surface-container'}`}
        >
          <span className="material-symbols-outlined" style={activeTab === 'favorites' ? { fontVariationSettings: "'FILL' 1" } : {}}>favorite</span>
          <span className="font-body-base text-body-base">Favorites</span>
        </button>
        <button
          onClick={() => setActiveTab('custom')}
          className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors text-left ${activeTab === 'custom' ? 'text-primary bg-primary-fixed-dim/20 font-semibold' : 'text-on-surface-variant hover:bg-surface-container'}`}
        >
          <span className="material-symbols-outlined" style={activeTab === 'custom' ? { fontVariationSettings: "'FILL' 1" } : {}}>menu_book</span>
          <span className="font-body-base text-body-base">My Recipes</span>
        </button>
        <button
          onClick={() => setActiveTab('categories')}
          className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors text-left ${activeTab === 'categories' ? 'text-primary bg-primary-fixed-dim/20 font-semibold' : 'text-on-surface-variant hover:bg-surface-container'}`}
        >
          <span className="material-symbols-outlined" style={activeTab === 'categories' ? { fontVariationSettings: "'FILL' 1" } : {}}>category</span>
          <span className="font-body-base text-body-base">All Recipes</span>
        </button>
      </nav>
      <div className="mt-auto px-4 py-4 border-t border-outline-variant">
        <button 
          onClick={onAddClick}
          className="w-full flex items-center justify-center gap-2 bg-primary text-on-primary py-2 px-4 rounded-lg font-semibold hover:opacity-90 transition-opacity"
        >
          <span className="material-symbols-outlined text-[20px]">add</span>
          Add New Recipe
        </button>
      </div>
    </aside>
  );
}
