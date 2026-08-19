export function MobileHeader() {
  return (
    <header className="bg-surface/80 backdrop-blur-md lg:hidden sticky top-0 w-full z-50 flex justify-between items-center px-4 py-3 border-b border-outline-variant">
      <span className="font-h1-mobile text-h1-mobile font-bold text-primary">RecipeBox</span>
      <div className="flex items-center gap-4">
        <button className="text-on-surface-variant hover:text-primary transition-colors">
          <span className="material-symbols-outlined">search</span>
        </button>
        <button className="text-on-surface-variant hover:text-primary transition-colors">
          <span className="material-symbols-outlined">menu</span>
        </button>
      </div>
    </header>
  );
}
