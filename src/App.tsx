import React, { useState, KeyboardEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  ArrowLeft, 
  Heart, 
  Clock, 
  X, 
  Utensils, 
  Check, 
  Plus, 
  Globe, 
  Mail, 
  User, 
  Leaf, 
  Printer, 
  BookOpen, 
  MessageSquare,
  Sparkles,
  ChevronRight
} from "lucide-react";
import { SAMPLE_RECIPES, DECORATIVE_IMAGES, Recipe } from "./data";

export default function App() {
  const [ingredients, setIngredients] = useState<string[]>(["Spinach", "Eggs"]);
  const [inputValue, setInputValue] = useState("");
  const [currentScreen, setCurrentScreen] = useState<"input" | "results">("input");
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [checkedIngredients, setCheckedIngredients] = useState<Record<string, boolean>>({});

  // Navigation state (for highlighting top bar links)
  const [activeTab, setActiveTab] = useState<"home" | "recipes" | "tips">("home");

  // Add an ingredient chip
  const addIngredient = (name: string) => {
    const trimmed = name.trim();
    if (!trimmed) return;
    
    // Check for duplicates (case-insensitive)
    const exists = ingredients.some(
      (ing) => ing.toLowerCase() === trimmed.toLowerCase()
    );
    
    if (!exists) {
      setIngredients([...ingredients, trimmed]);
    }
  };

  // Remove an ingredient chip
  const removeIngredient = (indexToRemove: number) => {
    setIngredients(ingredients.filter((_, idx) => idx !== indexToRemove));
  };

  // Handle key press in textarea
  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      if (inputValue.trim()) {
        // Support comma separation
        const items = inputValue.split(/,|\n/);
        items.forEach((item) => addIngredient(item));
        setInputValue("");
      }
    }
  };

  // Triggered when clicking find recipes
  const handleFindRecipes = () => {
    setCurrentScreen("results");
    setActiveTab("recipes");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Start over
  const handleStartOver = () => {
    setCurrentScreen("input");
    setActiveTab("home");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Toggle favorite recipe
  const toggleFavorite = (id: string, e: React.MouseEvent) => {
    e.stopPropagation(); // Avoid opening recipe
    if (favorites.includes(id)) {
      setFavorites(favorites.filter((favId) => favId !== id));
    } else {
      setFavorites([...favorites, id]);
    }
  };

  // Open recipe instructions detail view
  const openRecipeDetails = (recipe: Recipe) => {
    setSelectedRecipe(recipe);
    // Reset checked state for instructions list
    setCheckedIngredients({});
  };

  // Close recipe details modal
  const closeRecipeDetails = () => {
    setSelectedRecipe(null);
  };

  // Toggle checklist ingredient
  const toggleCheckedIngredient = (ing: string) => {
    setCheckedIngredients((prev) => ({
      ...prev,
      [ing]: !prev[ing],
    }));
  };

  // Check if recipe matches ANY user ingredients (for smart dynamic badge highlights!)
  const isIngredientMatched = (recipeIng: string) => {
    return ingredients.some(
      (userIng) => userIng.toLowerCase() === recipeIng.toLowerCase()
    );
  };

  const inspirationList = ["Tomato", "Chicken", "Pasta", "Bell Peppers"];

  return (
    <div id="leftoverchef-app" className="bg-background text-on-surface font-sans min-h-screen flex flex-col relative overflow-hidden selection:bg-primary-fixed selection:text-on-primary-fixed">
      
      {/* Decorative blurred spots */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-primary/5 rounded-full blur-[140px] pointer-events-none z-0" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-secondary-container/5 rounded-full blur-[140px] pointer-events-none z-0" />

      {/* Top App Header */}
      <header id="top-header" className="bg-background/80 backdrop-blur-md sticky top-0 z-40 border-b border-outline-variant/20 transition-all duration-200">
        <div className="flex justify-between items-center w-full px-6 md:px-12 py-4 max-w-7xl mx-auto">
          <div className="flex items-center gap-2 cursor-pointer" onClick={handleStartOver}>
            <div className="bg-primary/10 p-2 rounded-xl text-primary flex items-center justify-center">
              <Utensils className="w-6 h-6" />
            </div>
            <span className="font-display text-2xl font-extrabold text-primary tracking-tight">
              LeftoverChef
            </span>
          </div>
          
          <nav className="hidden md:flex items-center gap-8">
            <button 
              id="nav-home"
              onClick={handleStartOver}
              className={`font-display text-sm font-semibold tracking-wide py-1 border-b-2 transition-all duration-200 ${
                activeTab === "home" 
                  ? "text-primary border-primary" 
                  : "text-on-surface-variant border-transparent hover:text-primary"
              }`}
            >
              Home
            </button>
            <button 
              id="nav-recipes"
              onClick={() => {
                setCurrentScreen("results");
                setActiveTab("recipes");
              }}
              className={`font-display text-sm font-semibold tracking-wide py-1 border-b-2 transition-all duration-200 ${
                activeTab === "recipes" 
                  ? "text-primary border-primary" 
                  : "text-on-surface-variant border-transparent hover:text-primary"
              }`}
            >
              Recipes
            </button>
            <button 
              id="nav-tips"
              onClick={() => {
                setActiveTab("tips");
                alert("Sustainable kitchen tip: Keep a small 'use-first' box in your fridge for wilted herbs, half-cut lemons, and open sauces so you use them before they go bad!");
              }}
              className={`font-display text-sm font-semibold tracking-wide py-1 border-b-2 transition-all duration-200 ${
                activeTab === "tips" 
                  ? "text-primary border-primary" 
                  : "text-on-surface-variant border-transparent hover:text-primary"
              }`}
            >
              Food Waste Tips
            </button>
          </nav>

          <div className="flex items-center gap-3">
            <button 
              id="user-profile-btn"
              className="w-10 h-10 rounded-full bg-primary/10 hover:bg-primary/20 text-primary flex items-center justify-center transition-colors"
              onClick={() => alert("Welcome to LeftoverChef! Together we are saving food and reducing landfill waste.")}
            >
              <User className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-grow max-w-7xl w-full mx-auto px-4 md:px-12 py-8 z-10">
        <AnimatePresence mode="wait">
          
          {/* SCREEN 1: INPUT SCREEN */}
          {currentScreen === "input" && (
            <motion.div
              key="input-screen"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35 }}
              className="flex flex-col items-center"
            >
              {/* Hero Banner Section */}
              <section className="text-center max-w-3xl mx-auto mt-6 md:mt-12 mb-8 md:mb-12">
                <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-extrabold text-on-surface tracking-tight leading-tight mb-4">
                  What's in your fridge?
                </h1>
                <p className="font-sans text-base md:text-lg text-on-surface-variant leading-relaxed max-w-xl mx-auto">
                  Turn your leftovers into delicious meals and help reduce food waste. Simply list your ingredients and let's cook something fresh.
                </p>
              </section>

              {/* Main Input Card */}
              <section id="input-section" className="w-full max-w-3xl glass-panel rounded-[32px] p-6 md:p-8 shadow-sm border border-outline-variant relative group mb-12">
                <div className="flex flex-col gap-4">
                  <div className="relative">
                    <textarea
                      id="ingredient-textarea"
                      className="w-full min-h-[160px] bg-white border border-outline-variant/40 focus:border-primary focus:ring-2 focus:ring-primary/20 rounded-2xl p-5 md:p-6 font-sans text-base md:text-lg text-on-surface placeholder:text-outline/70 transition-all resize-none shadow-sm outline-none"
                      placeholder="e.g. eggs, spinach, leftover rice, onion"
                      value={inputValue}
                      onChange={(e) => setInputValue(e.target.value)}
                      onKeyDown={handleKeyDown}
                    />
                    <div className="absolute bottom-4 right-4 flex items-center gap-1.5 pointer-events-none">
                      <span className="text-xs text-outline font-medium tracking-wide">
                        Press Enter to add
                      </span>
                    </div>
                  </div>

                  {/* Manual add button in case enter doesn't occur */}
                  {inputValue.trim() && (
                    <div className="flex justify-end -mt-2">
                      <button 
                        onClick={() => {
                          const items = inputValue.split(/,|\n/);
                          items.forEach((item) => addIngredient(item));
                          setInputValue("");
                        }}
                        className="flex items-center gap-1.5 text-xs font-bold text-primary hover:text-on-primary-fixed-variant transition-colors"
                      >
                        <Plus className="w-4 h-4" /> Add Ingredients
                      </button>
                    </div>
                  )}

                  {/* Removable Ingredient Chips */}
                  <div className="flex flex-wrap gap-2 min-h-[44px] px-1 py-2">
                    {ingredients.length === 0 ? (
                      <span className="text-sm text-outline italic py-2">
                        No ingredients added yet. Try typing or clicking suggestions below.
                      </span>
                    ) : (
                      ingredients.map((ingredient, idx) => (
                        <div
                          key={`${ingredient}-${idx}`}
                          className="ingredient-chip-appear bg-primary-container/10 border border-primary-container/20 text-on-primary-container px-4 py-2 rounded-full text-sm font-semibold flex items-center gap-2 group transition-all hover:bg-primary-container/15 cursor-default"
                        >
                          <span>{ingredient}</span>
                          <button
                            type="button"
                            onClick={() => removeIngredient(idx)}
                            className="text-on-primary-container/70 hover:text-error transition-colors flex items-center justify-center p-0.5 rounded-full"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))
                    )}
                  </div>

                  {/* Primary Find Recipes Button */}
                  <button
                    id="find-recipes-btn"
                    onClick={handleFindRecipes}
                    className="mt-2 bg-primary text-on-primary font-display font-bold py-4.5 px-10 rounded-full shadow-lg hover:shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-2.5 w-full md:w-auto self-center cursor-pointer"
                  >
                    <Utensils className="w-5 h-5" />
                    <span>Find Recipes</span>
                  </button>
                </div>
              </section>

              {/* Quick Fill Examples */}
              <section id="suggestions-section" className="flex flex-col items-center gap-4 mb-16">
                <span className="text-sm font-semibold text-on-surface-variant opacity-80">
                  Need inspiration? Try these:
                </span>
                <div className="flex flex-wrap justify-center gap-3">
                  {inspirationList.map((item) => {
                    const isAlreadyAdded = ingredients.some(
                      (ing) => ing.toLowerCase() === item.toLowerCase()
                    );
                    return (
                      <button
                        key={item}
                        onClick={() => addIngredient(item)}
                        disabled={isAlreadyAdded}
                        className={`px-5 py-2.5 rounded-full text-sm font-semibold border transition-all duration-200 cursor-pointer ${
                          isAlreadyAdded
                            ? "bg-surface-container-high text-outline/50 border-transparent cursor-not-allowed"
                            : "bg-surface-container-low hover:bg-secondary-container/20 text-on-surface border-outline-variant/40 hover:border-secondary-container"
                        }`}
                      >
                        {item} {isAlreadyAdded && "✓"}
                      </button>
                    );
                  })}
                </div>
              </section>

              {/* Decorative Visual Ingredients Grid */}
              <section id="visual-assets-section" className="w-full grid grid-cols-2 md:grid-cols-4 gap-6 opacity-95">
                <div className="h-64 rounded-[32px] overflow-hidden shadow-sm hover:scale-[1.03] transition-all duration-500 bg-surface-variant">
                  <img 
                    className="w-full h-full object-cover" 
                    src={DECORATIVE_IMAGES.spinachTomatoes} 
                    alt="Fresh organic spinach leaves and ripe red cherry tomatoes"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="h-64 rounded-[32px] overflow-hidden shadow-sm mt-10 hover:scale-[1.03] transition-all duration-500 bg-surface-variant">
                  <img 
                    className="w-full h-full object-cover" 
                    src={DECORATIVE_IMAGES.eggs} 
                    alt="Rustic bowl filled with brown farm-fresh eggs"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="h-64 rounded-[32px] overflow-hidden shadow-sm hover:scale-[1.03] transition-all duration-500 bg-surface-variant">
                  <img 
                    className="w-full h-full object-cover" 
                    src={DECORATIVE_IMAGES.pastaShapes} 
                    alt="Arrangement of various dry pasta shapes and grains"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="h-64 rounded-[32px] overflow-hidden shadow-sm mt-10 hover:scale-[1.03] transition-all duration-500 bg-surface-variant">
                  <img 
                    className="w-full h-full object-cover" 
                    src={DECORATIVE_IMAGES.saladBowl} 
                    alt="Healthy mixed greens salad with lemon slices"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </section>
            </motion.div>
          )}

          {/* SCREEN 2: RESULTS SCREEN */}
          {currentScreen === "results" && (
            <motion.div
              key="results-screen"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35 }}
              className="w-full"
            >
              {/* Back / Start Over button */}
              <div className="mb-8">
                <button 
                  id="back-to-input-btn"
                  onClick={handleStartOver}
                  className="flex items-center gap-2 text-primary hover:text-on-primary-fixed-variant transition-all duration-200 group font-semibold cursor-pointer"
                >
                  <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                  <span className="text-sm font-bold">Start over</span>
                </button>
              </div>

              {/* Title Header */}
              <div className="mb-8">
                <h1 className="font-display text-3xl md:text-4xl font-extrabold text-on-surface mb-2">
                  Recipes you can make
                </h1>
                <p className="text-on-surface-variant font-medium text-sm md:text-base">
                  We found {SAMPLE_RECIPES.length} delicious ways to use your ingredients.
                </p>
              </div>

              {/* Alert Banner */}
              <div className="bg-secondary-container/10 border border-secondary-container/20 p-4.5 rounded-2xl flex items-start sm:items-center gap-4 mb-10 shadow-sm animate-pulse">
                <div className="bg-secondary-container text-on-secondary-container p-2 rounded-full flex items-center justify-center flex-shrink-0">
                  <Leaf className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-display text-xs font-black text-on-secondary-container uppercase tracking-widest">
                    Use this first
                  </p>
                  <p className="text-on-surface-variant text-sm md:text-base font-semibold">
                    Spinach wilts fastest — cook it today
                  </p>
                </div>
              </div>

              {/* Recipes Grid */}
              <div id="recipes-grid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
                {SAMPLE_RECIPES.map((recipe) => {
                  const isFavorited = favorites.includes(recipe.id);
                  return (
                    <article
                      key={recipe.id}
                      onClick={() => openRecipeDetails(recipe)}
                      className="recipe-card bg-white rounded-2xl overflow-hidden recipe-card-shadow transition-all duration-300 flex flex-col group cursor-pointer border border-outline-variant/10 hover:border-primary/20"
                    >
                      {/* Image Thumbnail section */}
                      <div className="relative h-52 overflow-hidden bg-surface-variant">
                        <img 
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
                          src={recipe.image} 
                          alt={recipe.title}
                          referrerPolicy="no-referrer"
                        />
                        {/* Favorite button absolute overlay */}
                        <button
                          onClick={(e) => toggleFavorite(recipe.id, e)}
                          className="absolute top-4 right-4 bg-white/90 backdrop-blur-md p-2 rounded-full text-on-surface-variant hover:text-error transition-all shadow-md flex items-center justify-center"
                        >
                          <Heart 
                            className={`w-4.5 h-4.5 transition-colors ${
                              isFavorited ? "fill-error text-error scale-110" : "text-on-surface-variant hover:scale-110"
                            }`} 
                          />
                        </button>
                        {/* Cook time badge absolute overlay */}
                        <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-md">
                          <Clock className="w-3.5 h-3.5 text-on-surface-variant" />
                          <span className="text-xs font-bold text-on-surface">
                            {recipe.cookTime}
                          </span>
                        </div>
                      </div>

                      {/* Content details inside card */}
                      <div className="p-6 flex flex-col flex-grow">
                        <h3 className="font-display text-xl font-extrabold text-on-surface mb-4 leading-snug group-hover:text-primary transition-colors">
                          {recipe.title}
                        </h3>
                        
                        {/* Uses your ingredients checklist */}
                        <div className="mb-4">
                          <span className="text-primary text-[10px] uppercase font-black tracking-widest block mb-2">
                            Uses your ingredients
                          </span>
                          <div className="flex flex-wrap gap-1.5">
                            {recipe.usesYourIngredients.map((ing) => {
                              const matched = isIngredientMatched(ing);
                              return (
                                <span 
                                  key={ing}
                                  className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${
                                    matched 
                                      ? "bg-primary/10 text-primary border border-primary/20"
                                      : "bg-surface-container text-on-surface-variant/70"
                                  }`}
                                >
                                  {ing} {matched && "✓"}
                                </span>
                              );
                            })}
                          </div>
                        </div>

                        {/* You will also need ingredients */}
                        <div className="mb-6">
                          <span className="text-on-surface-variant/60 text-[10px] uppercase font-black tracking-widest block mb-2">
                            You'll also need
                          </span>
                          <div className="flex flex-wrap gap-1.5">
                            {recipe.alsoNeed.map((ing) => (
                              <span 
                                key={ing}
                                className="bg-surface-container-low text-on-surface-variant px-3 py-1 rounded-full text-xs font-semibold border border-outline-variant/10"
                              >
                                {ing}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Action CTA Button */}
                        <button
                          onClick={() => openRecipeDetails(recipe)}
                          className="mt-auto w-full bg-primary text-on-primary py-3 px-6 rounded-xl font-bold hover:bg-on-primary-fixed-variant transition-all flex items-center justify-center gap-1.5 shadow-sm hover:shadow group-hover:scale-[1.01]"
                        >
                          <span>View recipe</span>
                          <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* FULL INSTRUCTIONS MODAL/DRAWER (HIGH FIDELITY EXPANSION) */}
      <AnimatePresence>
        {selectedRecipe && (
          <motion.div 
            id="recipe-detail-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex justify-center items-end md:items-center p-0 md:p-6 overflow-y-auto"
          >
            {/* Modal Body */}
            <motion.div 
              initial={{ y: "50px", scale: 0.95 }}
              animate={{ y: 0, scale: 1 }}
              exit={{ y: "50px", scale: 0.95 }}
              transition={{ type: "spring", damping: 25, stiffness: 350 }}
              className="bg-background w-full max-w-5xl rounded-t-[32px] md:rounded-[32px] shadow-2xl overflow-hidden border border-outline-variant/30 flex flex-col max-h-[92vh] md:max-h-[85vh] relative"
              onClick={(e) => e.stopPropagation()}
            >
              
              {/* Close Button top-right */}
              <button 
                id="close-modal-btn"
                onClick={closeRecipeDetails}
                className="absolute top-4 right-4 z-50 bg-black/50 hover:bg-black/70 md:bg-white/90 md:hover:bg-white text-white md:text-on-surface p-2.5 rounded-full shadow-lg transition-all"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Scrollable Modal Content */}
              <div className="overflow-y-auto flex-grow p-6 md:p-10">
                
                {/* Header breadcrumb & info */}
                <div className="flex items-center gap-2 mb-4 text-on-surface-variant font-semibold text-xs md:text-sm">
                  <span>Recipes</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                  <span className="text-primary">{selectedRecipe.title}</span>
                </div>

                {/* Hero Section of recipe details */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-10">
                  <div className="lg:col-span-7">
                    <div className="relative overflow-hidden rounded-2xl aspect-[16/10] bg-surface-variant shadow-sm border border-outline-variant/10">
                      <img 
                        className="w-full h-full object-cover" 
                        src={selectedRecipe.image} 
                        alt={selectedRecipe.title} 
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  </div>
                  <div className="lg:col-span-5 flex flex-col justify-center gap-4">
                    <div className="flex flex-wrap gap-2">
                      {selectedRecipe.tags.map((tag) => (
                        <span 
                          key={tag}
                          className="bg-primary-container/20 text-primary px-3 py-1 rounded-full text-xs font-bold"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    
                    <h2 className="font-display text-2xl md:text-4xl font-extrabold text-on-surface leading-tight">
                      {selectedRecipe.title}
                    </h2>
                    
                    <p className="text-on-surface-variant text-sm md:text-base leading-relaxed font-medium">
                      {selectedRecipe.description}
                    </p>

                    {/* Meta info boxes (prep, cook, serves) */}
                    <div className="grid grid-cols-3 gap-4 py-4 border-y border-outline-variant/30 my-2 text-center">
                      <div className="flex flex-col">
                        <span className="text-on-surface-variant font-bold text-[10px] uppercase tracking-wider mb-1">
                          Prep Time
                        </span>
                        <span className="font-display font-extrabold text-sm md:text-base text-on-surface">
                          {selectedRecipe.prepTime}
                        </span>
                      </div>
                      <div className="flex flex-col border-x border-outline-variant/30">
                        <span className="text-on-surface-variant font-bold text-[10px] uppercase tracking-wider mb-1">
                          Cook Time
                        </span>
                        <span className="font-display font-extrabold text-sm md:text-base text-on-surface">
                          {selectedRecipe.cookTime}
                        </span>
                      </div>
                      <div className="flex flex-col">
                        <span className="text-on-surface-variant font-bold text-[10px] uppercase tracking-wider mb-1">
                          Serves
                        </span>
                        <span className="font-display font-extrabold text-sm md:text-base text-on-surface">
                          {selectedRecipe.serves}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Split grid columns (Ingredients list left, Instructions right) */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12">
                  
                  {/* Left Column: Interactive checklist */}
                  <aside className="lg:col-span-4">
                    <div className="bg-white p-6 md:p-8 rounded-2xl recipe-card-shadow border border-outline-variant/15">
                      <h3 className="font-display text-lg md:text-xl font-extrabold mb-5 flex items-center gap-2 text-primary">
                        <Check className="w-5 h-5" />
                        <span>Ingredients</span>
                      </h3>
                      <ul className="space-y-4">
                        {selectedRecipe.steps[0] && (
                          // Mocking beautiful complete ingredients checklist based on actual recipe
                          selectedRecipe.id === "omelette" ? (
                            <>
                              {[
                                "3 Large Farm-Fresh Eggs",
                                "1 handful Wilted Spinach or Kale",
                                "2 tbsp Chopped Herbs (Parsley, Dill, or Chives)",
                                "1/4 Avocado, sliced",
                                "1 tbsp Feta or Goat Cheese (Optional)",
                                "Pinch of Sea Salt & Black Pepper",
                                "1 tsp Grass-fed Butter or Olive Oil"
                              ].map((ing) => {
                                const isChecked = !!checkedIngredients[ing];
                                return (
                                  <li key={ing} className="flex items-start gap-3 select-none">
                                    <input 
                                      type="checkbox" 
                                      id={ing}
                                      checked={isChecked}
                                      onChange={() => toggleCheckedIngredient(ing)}
                                      className="mt-1 w-5 h-5 rounded border-outline-variant text-primary focus:ring-primary focus:ring-offset-0 transition-all cursor-pointer"
                                    />
                                    <span className={`text-sm text-on-surface transition-all cursor-pointer ${
                                      isChecked ? "line-through opacity-40 text-outline" : "font-medium"
                                    }`} onClick={() => toggleCheckedIngredient(ing)}>
                                      {ing}
                                    </span>
                                  </li>
                                );
                              })}
                            </>
                          ) : selectedRecipe.id === "fried_rice" ? (
                            <>
                              {[
                                "2 cups Leftover Cold Cooked Rice",
                                "1 medium Onion, diced",
                                "1/2 cup Green Peas",
                                "2 Farm-Fresh Eggs, whisked",
                                "2 tbsp Soy Sauce",
                                "1 clove Garlic, minced",
                                "1 tbsp Cooking Oil"
                              ].map((ing) => {
                                const isChecked = !!checkedIngredients[ing];
                                return (
                                  <li key={ing} className="flex items-start gap-3 select-none">
                                    <input 
                                      type="checkbox" 
                                      id={ing}
                                      checked={isChecked}
                                      onChange={() => toggleCheckedIngredient(ing)}
                                      className="mt-1 w-5 h-5 rounded border-outline-variant text-primary focus:ring-primary focus:ring-offset-0 transition-all cursor-pointer"
                                    />
                                    <span className={`text-sm text-on-surface transition-all cursor-pointer ${
                                      isChecked ? "line-through opacity-40 text-outline" : "font-medium"
                                    }`} onClick={() => toggleCheckedIngredient(ing)}>
                                      {ing}
                                    </span>
                                  </li>
                                );
                              })}
                            </>
                          ) : (
                            <>
                              {[
                                "8 oz Penne Pasta",
                                "2 cups Fresh Spinach Leaves",
                                "1 small Onion, finely chopped",
                                "1/2 cup Heavy Cream",
                                "1 tbsp Olive Oil",
                                "1/4 cup Grated Parmesan Cheese",
                                "Salt & Black Pepper to taste"
                              ].map((ing) => {
                                const isChecked = !!checkedIngredients[ing];
                                return (
                                  <li key={ing} className="flex items-start gap-3 select-none">
                                    <input 
                                      type="checkbox" 
                                      id={ing}
                                      checked={isChecked}
                                      onChange={() => toggleCheckedIngredient(ing)}
                                      className="mt-1 w-5 h-5 rounded border-outline-variant text-primary focus:ring-primary focus:ring-offset-0 transition-all cursor-pointer"
                                    />
                                    <span className={`text-sm text-on-surface transition-all cursor-pointer ${
                                      isChecked ? "line-through opacity-40 text-outline" : "font-medium"
                                    }`} onClick={() => toggleCheckedIngredient(ing)}>
                                      {ing}
                                    </span>
                                  </li>
                                );
                              })}
                            </>
                          )
                        )}
                      </ul>

                      {/* Sustainability Tip box */}
                      {selectedRecipe.sustainabilityTip && (
                        <div className="mt-8 p-5 bg-surface-container-low rounded-xl border border-primary/10">
                          <div className="flex items-center gap-2 mb-2 text-primary">
                            <Leaf className="w-4 h-4" />
                            <h4 className="text-xs font-black uppercase tracking-wider">
                              Sustainability Tip
                            </h4>
                          </div>
                          <p className="text-xs text-on-surface-variant leading-relaxed font-semibold">
                            {selectedRecipe.sustainabilityTip}
                          </p>
                        </div>
                      )}
                    </div>
                  </aside>

                  {/* Right Column: Steps list */}
                  <div className="lg:col-span-8 space-y-8">
                    <section>
                      <h3 className="font-display text-lg md:text-xl font-extrabold mb-6 flex items-center gap-2">
                        <BookOpen className="w-5 h-5 text-primary" />
                        <span>Step-by-Step Instructions</span>
                      </h3>
                      
                      <div className="space-y-8">
                        {selectedRecipe.steps.map((step) => (
                          <div 
                            key={step.number} 
                            className="grid grid-cols-1 md:grid-cols-12 gap-4 pb-6 border-b border-outline-variant/20 last:border-none"
                          >
                            <div className="md:col-span-1">
                              <div className="w-8 h-8 rounded-full bg-primary text-on-primary flex items-center justify-center font-bold text-sm">
                                {step.number}
                              </div>
                            </div>
                            <div className="md:col-span-6">
                              <h4 className="font-display font-extrabold text-base text-on-surface mb-1">
                                {step.title}
                              </h4>
                              <p className="text-on-surface-variant text-sm leading-relaxed font-medium">
                                {step.description}
                              </p>
                            </div>
                            <div className="md:col-span-5">
                              <div className="rounded-xl overflow-hidden aspect-[16/10] bg-surface-variant shadow-sm border border-outline-variant/10">
                                <img 
                                  className="w-full h-full object-cover" 
                                  src={step.image} 
                                  alt={step.title} 
                                  referrerPolicy="no-referrer"
                                />
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </section>

                    {/* Chef Notes Reviews */}
                    {selectedRecipe.chefNotes && (
                      <section className="pt-6 border-t border-outline-variant/30">
                        <h3 className="font-display text-lg font-extrabold mb-6 flex items-center gap-2">
                          <MessageSquare className="w-5 h-5 text-primary" />
                          <span>Chef Notes</span>
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {selectedRecipe.chefNotes.map((note, idx) => (
                            <div 
                              key={idx} 
                              className="p-5 bg-white rounded-2xl border border-outline-variant/20 shadow-sm flex flex-col justify-between"
                            >
                              <p className="text-sm italic text-on-surface-variant font-medium mb-4 leading-relaxed">
                                "{note.note}"
                              </p>
                              <div className="flex items-center gap-3.5 mt-auto">
                                <div className={`w-8 h-8 rounded-full ${note.avatarBg} flex items-center justify-center text-xs font-bold`}>
                                  {note.initials}
                                </div>
                                <div className="flex flex-col">
                                  <span className="text-xs font-extrabold text-on-surface">{note.author}</span>
                                  <span className="text-[10px] text-on-surface-variant">{note.time}</span>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </section>
                    )}
                  </div>
                </div>

              </div>

              {/* Close footer button for mobile */}
              <div className="border-t border-outline-variant/20 p-4 flex justify-end bg-surface-container-low md:hidden">
                <button 
                  onClick={closeRecipeDetails}
                  className="bg-primary text-on-primary font-bold py-2 px-6 rounded-full text-sm shadow-sm"
                >
                  Close Recipe
                </button>
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* FOOTER */}
      <footer className="bg-surface-container border-t border-outline-variant mt-20 z-10">
        <div className="w-full py-10 px-6 md:px-12 flex flex-col md:flex-row justify-between items-center max-w-7xl mx-auto gap-8">
          <div className="flex flex-col items-center md:items-start gap-2">
            <span className="font-display text-lg font-extrabold text-primary">
              LeftoverChef
            </span>
            <p className="text-xs font-semibold text-on-surface-variant opacity-80 text-center md:text-left">
              © 2026 LeftoverChef. Eat well, waste less.
            </p>
          </div>
          
          <nav className="flex gap-6 md:gap-8 flex-wrap justify-center">
            <button 
              onClick={() => alert("LeftoverChef is built with love to stop food waste. We help home cooks turn leftover items into creative dishes.")}
              className="text-on-surface-variant hover:text-primary underline decoration-2 underline-offset-4 transition-all duration-200 text-xs font-bold"
            >
              About Us
            </button>
            <button 
              onClick={() => {
                alert("Waste Calculator Idea: The average household wastes about $1,500 of food yearly! Shop with a list, freeze leftovers, and keep fruits separated to save the planet.");
              }}
              className="text-on-surface-variant hover:text-primary underline decoration-2 underline-offset-4 transition-all duration-200 text-xs font-bold"
            >
              Sustainability Guide
            </button>
            <button 
              onClick={() => alert("Feel free to contact us at support@leftoverchef.org. Let's make food conservation fun!")}
              className="text-on-surface-variant hover:text-primary underline decoration-2 underline-offset-4 transition-all duration-200 text-xs font-bold"
            >
              Contact
            </button>
          </nav>
          
          <div className="flex gap-4">
            <button 
              onClick={() => alert("Sharing LeftoverChef is an easy way to promote food preservation!")}
              className="w-10 h-10 rounded-full bg-surface-container-highest hover:bg-surface-variant flex items-center justify-center text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
            >
              <Globe className="w-4 h-4" />
            </button>
            <button 
              onClick={() => alert("Subscribe to our newsletter for weekly waste-reducing meal guides!")}
              className="w-10 h-10 rounded-full bg-surface-container-highest hover:bg-surface-variant flex items-center justify-center text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
            >
              <Mail className="w-4 h-4" />
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
