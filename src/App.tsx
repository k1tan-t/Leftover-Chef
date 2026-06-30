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
  ChevronRight,
  Flame,
  TrendingUp,
  Award,
  DollarSign,
  Activity,
  Users,
  Calendar,
  Share2,
  Bookmark,
  Trash2,
  Info
} from "lucide-react";
import { SAMPLE_RECIPES, DECORATIVE_IMAGES, Recipe } from "./data";

export default function App() {
  const [ingredients, setIngredients] = useState<string[]>(["Spinach", "Eggs"]);
  const [inputValue, setInputValue] = useState("");
  const [currentScreen, setCurrentScreen] = useState<"input" | "results">("input");
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
  const [favorites, setFavorites] = useState<string[]>(["frittata", "apple_bake"]);
  const [checkedIngredients, setCheckedIngredients] = useState<Record<string, boolean>>({});

  // Navigation State
  // "home" (Input view), "recipes" (Results view), "tips" (Food waste tips guide), "dashboard" (User account summary)
  const [activeTab, setActiveTab] = useState<"home" | "recipes" | "tips" | "dashboard">("home");

  // Interactive Waste Calculator States
  const [householdSize, setHouseholdSize] = useState<number>(3);
  const [weeklySpend, setWeeklySpend] = useState<number>(150);
  const [calculatorPlanOpen, setCalculatorPlanOpen] = useState<boolean>(false);

  // Bread Tutorial State
  const [breadTutorialOpen, setBreadTutorialOpen] = useState<boolean>(false);

  // Interactive Pantry State (Dashboard)
  const [pantryItems, setPantryItems] = useState([
    { id: "1", name: "Farm Eggs", amount: "6 left", status: "Stable", bg: "bg-primary/10 text-primary border-primary/20", added: "2 days ago" },
    { id: "2", name: "Olive Oil", amount: "1/4 bottle", status: "Low", bg: "bg-error/10 text-error border-error/20", added: "1 week ago", isLow: true },
    { id: "3", name: "Fresh Spinach", amount: "1 container", status: "Expiring soon", bg: "bg-secondary-container text-on-secondary-container border-secondary-container/20", added: "3 days ago", isExpiring: true },
    { id: "4", name: "Assorted Herbs", amount: "Fresh bunch", status: "Stable", bg: "bg-primary/10 text-primary border-primary/20", added: "Yesterday" }
  ]);
  const [newPantryName, setNewPantryName] = useState("");
  const [newPantryAmount, setNewPantryAmount] = useState("");
  const [pantryStatusMessage, setPantryStatusMessage] = useState("");

  // Add an ingredient chip to primary fridge finder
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
    e.stopPropagation();
    if (favorites.includes(id)) {
      setFavorites(favorites.filter((favId) => favId !== id));
    } else {
      setFavorites([...favorites, id]);
    }
  };

  // Open recipe instructions detail view
  const openRecipeDetails = (recipe: Recipe) => {
    setSelectedRecipe(recipe);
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

  // Interactive Pantry additions
  const handleAddPantryItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPantryName.trim()) return;

    const freshItem = {
      id: Date.now().toString(),
      name: newPantryName.trim(),
      amount: newPantryAmount.trim() || "1 unit",
      status: "Stable",
      bg: "bg-primary/10 text-primary border-primary/20",
      added: "Just now"
    };

    setPantryItems([freshItem, ...pantryItems]);
    setNewPantryName("");
    setNewPantryAmount("");
    setPantryStatusMessage(`Successfully added "${freshItem.name}" to your virtual pantry!`);
    setTimeout(() => setPantryStatusMessage(""), 4000);
  };

  // Remove pantry item
  const handleRemovePantryItem = (id: string) => {
    setPantryItems(pantryItems.filter(item => item.id !== id));
  };

  // Random / Surprise Me selection
  const triggerSurpriseRecipe = () => {
    const randomIndex = Math.floor(Math.random() * SAMPLE_RECIPES.length);
    const chosen = SAMPLE_RECIPES[randomIndex];
    openRecipeDetails(chosen);
  };

  const inspirationList = ["Tomato", "Chicken", "Pasta", "Bell Peppers"];

  // Waste Calculator formula estimations
  const estimatedSavingsYearly = Math.round(weeklySpend * 52 * 0.18 * (1 + 0.08 * (householdSize - 1)));
  const poundsDivertedYearly = Math.round(householdSize * 92 * 1.4);

  return (
    <div id="leftoverchef-app" className="bg-background text-on-surface font-sans min-h-screen flex flex-col relative overflow-hidden selection:bg-primary-fixed selection:text-on-primary-fixed">
      
      {/* Decorative blurred spots */}
      <div className="absolute top-[-10%] left-[-10%] w-[55%] h-[55%] bg-primary/5 rounded-full blur-[140px] pointer-events-none z-0" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[55%] h-[55%] bg-secondary-container/5 rounded-full blur-[140px] pointer-events-none z-0" />

      {/* Top App Header */}
      <header id="top-header" className="bg-background/80 backdrop-blur-md sticky top-0 z-40 border-b border-outline-variant/20 transition-all duration-200">
        <div className="flex justify-between items-center w-full px-6 md:px-12 py-4 max-w-7xl mx-auto">
          <div className="flex items-center gap-2 cursor-pointer" onClick={handleStartOver}>
            <div className="bg-primary/10 p-2 rounded-xl text-primary flex items-center justify-center">
              <Utensils className="w-6 h-6" />
            </div>
            <div className="flex flex-col">
              <span className="font-display text-2xl font-extrabold text-primary tracking-tight leading-none">
                LeftoverChef
              </span>
              <span className="text-[10px] text-on-surface-variant font-bold tracking-wide mt-1">
                Zero Waste cooking
              </span>
            </div>
          </div>
          
          <nav className="hidden md:flex items-center gap-8">
            <button 
              id="nav-home"
              onClick={handleStartOver}
              className={`font-display text-sm font-semibold tracking-wide py-1 border-b-2 transition-all duration-200 cursor-pointer ${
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
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className={`font-display text-sm font-semibold tracking-wide py-1 border-b-2 transition-all duration-200 cursor-pointer ${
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
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className={`font-display text-sm font-semibold tracking-wide py-1 border-b-2 transition-all duration-200 cursor-pointer ${
                activeTab === "tips" 
                  ? "text-primary border-primary" 
                  : "text-on-surface-variant border-transparent hover:text-primary"
              }`}
            >
              Food Waste Tips
            </button>
            <button 
              id="nav-dashboard"
              onClick={() => {
                setActiveTab("dashboard");
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className={`font-display text-sm font-semibold tracking-wide py-1 border-b-2 transition-all duration-200 cursor-pointer ${
                activeTab === "dashboard" 
                  ? "text-primary border-primary" 
                  : "text-on-surface-variant border-transparent hover:text-primary"
              }`}
            >
              Account Summary
            </button>
          </nav>

          <div className="flex items-center gap-3">
            <button 
              id="user-profile-btn"
              className={`px-4 py-2 rounded-full font-display text-sm font-bold flex items-center gap-2 transition-all ${
                activeTab === "dashboard"
                  ? "bg-primary text-on-primary shadow-sm"
                  : "bg-primary/10 hover:bg-primary/20 text-primary"
              }`}
              onClick={() => {
                setActiveTab("dashboard");
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
            >
              <User className="w-4 h-4" />
              <span>Chef Julian</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-grow max-w-7xl w-full mx-auto px-4 md:px-12 py-8 z-10">
        <AnimatePresence mode="wait">
          
          {/* TAB 1: HOME (INPUT SCREEN) */}
          {activeTab === "home" && currentScreen === "input" && (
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
                        className="flex items-center gap-1.5 text-xs font-bold text-primary hover:text-on-primary-fixed-variant transition-colors cursor-pointer"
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
                            className="text-on-primary-container/70 hover:text-error transition-colors flex items-center justify-center p-0.5 rounded-full cursor-pointer"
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

          {/* TAB 2: RECIPE RESULTS (SCREEN 2) */}
          {((activeTab === "recipes") || (activeTab === "home" && currentScreen === "results")) && (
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
                          className="absolute top-4 right-4 bg-white/90 backdrop-blur-md p-2 rounded-full text-on-surface-variant hover:text-error transition-all shadow-md flex items-center justify-center cursor-pointer"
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
                        <div className="flex justify-between items-start gap-2 mb-2">
                          <h3 className="font-display text-xl font-extrabold text-on-surface leading-snug group-hover:text-primary transition-colors">
                            {recipe.title}
                          </h3>
                        </div>
                        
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
                          className="mt-auto w-full bg-primary text-on-primary py-3 px-6 rounded-xl font-bold hover:bg-on-primary-fixed-variant transition-all flex items-center justify-center gap-1.5 shadow-sm hover:shadow group-hover:scale-[1.01] cursor-pointer"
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

          {/* TAB 3: FOOD WASTE TIPS (SUSTAINABILITY GUIDE) */}
          {activeTab === "tips" && (
            <motion.div
              key="tips-screen"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35 }}
              className="w-full"
            >
              {/* Header section matching exact copy */}
              <section className="text-center max-w-3xl mx-auto mt-6 md:mt-12 mb-12">
                <span className="bg-primary/10 text-primary px-4 py-1.5 rounded-full text-xs font-extrabold tracking-widest uppercase mb-4 inline-block">
                  Sustainability Guide
                </span>
                <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-extrabold text-on-surface tracking-tight leading-tight mb-4">
                  Waste Less, <span className="text-primary italic font-serif font-normal">Live More</span>
                </h1>
                <p className="font-sans text-base md:text-lg text-on-surface-variant leading-relaxed max-w-xl mx-auto">
                  Your kitchen is a sanctuary of sustainability. Learn how small shifts in how you shop, store, and cook can save money and the planet.
                </p>
              </section>

              {/* BENTO GRID (QUICK WINS) */}
              <section className="mb-16">
                <h2 className="font-display text-2xl font-extrabold text-on-surface mb-8">
                  Quick Wins for Zero-Waste
                </h2>
                
                <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
                  {/* Card 1: Freeze Your Herbs */}
                  <div className="md:col-span-4 bg-white rounded-[28px] p-8 border border-outline-variant/25 recipe-card-shadow flex flex-col justify-between group hover:border-primary/20 transition-all">
                    <div>
                      <div className="w-12 h-12 rounded-2xl bg-sky-50 text-sky-600 flex items-center justify-center mb-6">
                        <Clock className="w-6 h-6" /> {/* Represents freeze duration / timeline */}
                      </div>
                      <h3 className="font-display text-xl font-extrabold text-on-surface mb-3 group-hover:text-primary transition-colors">
                        Freeze Your Herbs
                      </h3>
                      <p className="text-sm text-on-surface-variant leading-relaxed font-medium">
                        Stop throwing away half-used herb bunches. Chop and freeze them in olive oil or water inside ice cube trays for easy cooking drops later!
                      </p>
                    </div>
                    <div className="mt-8 pt-4 border-t border-outline-variant/10 flex items-center justify-between">
                      <span className="text-xs font-black text-sky-600 uppercase tracking-widest">Ice Cube Hack</span>
                      <div className="flex gap-1">
                        <span className="w-2.5 h-2.5 rounded-full bg-sky-200"></span>
                        <span className="w-2.5 h-2.5 rounded-full bg-sky-400"></span>
                        <span className="w-2.5 h-2.5 rounded-full bg-sky-600"></span>
                      </div>
                    </div>
                  </div>

                  {/* Card 2: The Bread Revival */}
                  <div className="md:col-span-4 bg-[#fbf9f4] rounded-[28px] p-8 border border-outline-variant/25 recipe-card-shadow flex flex-col justify-between group hover:border-primary/20 transition-all">
                    <div>
                      <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-700 flex items-center justify-center mb-6">
                        <Flame className="w-6 h-6" /> {/* Heat revival */}
                      </div>
                      <h3 className="font-display text-xl font-extrabold text-on-surface mb-3 group-hover:text-primary transition-colors">
                        The Bread Revival
                      </h3>
                      <p className="text-sm text-on-surface-variant leading-relaxed font-medium">
                        Revive stale bread by misting it lightly with water, then baking at 350°F (180°C) for 5-10 minutes. It returns to fresh, crispy perfection!
                      </p>
                    </div>
                    <div className="mt-8">
                      <button 
                        onClick={() => setBreadTutorialOpen(true)}
                        className="bg-amber-100 hover:bg-amber-200 text-amber-800 text-xs font-bold px-4 py-2.5 rounded-full transition-all cursor-pointer flex items-center gap-1"
                      >
                        <span>Read Tutorial</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Card 3: Ethylene Awareness */}
                  <div className="md:col-span-4 bg-white rounded-[28px] p-8 border border-outline-variant/25 recipe-card-shadow flex flex-col justify-between group hover:border-primary/20 transition-all">
                    <div>
                      <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center mb-6">
                        <Leaf className="w-6 h-6" />
                      </div>
                      <h3 className="font-display text-xl font-extrabold text-on-surface mb-3 group-hover:text-primary transition-colors">
                        Ethylene Awareness
                      </h3>
                      <p className="text-sm text-on-surface-variant leading-relaxed font-medium">
                        Keep ethylene-producing fruits (bananas, apples, avocados) separate from leafy greens to double their shelf-life.
                      </p>
                      <div className="mt-4 bg-emerald-50/50 rounded-xl p-3 border border-emerald-100 flex items-start gap-2">
                        <Info className="w-4 h-4 text-emerald-700 mt-0.5 flex-shrink-0" />
                        <span className="text-xs text-emerald-800 font-semibold leading-relaxed">
                          Pro Tip: Store green onions upright in water on a sunny windowsill!
                        </span>
                      </div>
                    </div>
                    <div className="mt-6 flex flex-wrap gap-1.5">
                      <span className="bg-surface-container text-on-surface-variant px-2.5 py-1 rounded-full text-[10px] font-bold">Storage</span>
                      <span className="bg-surface-container text-on-surface-variant px-2.5 py-1 rounded-full text-[10px] font-bold">Produce</span>
                    </div>
                  </div>

                  {/* Card 4: Surprise Me */}
                  <div className="md:col-span-12 bg-primary text-on-primary rounded-[32px] p-8 md:p-10 flex flex-col md:flex-row justify-between items-center gap-8 relative overflow-hidden shadow-lg border border-primary-container">
                    <div className="absolute right-[-5%] top-[-10%] w-[40%] h-[120%] bg-white/5 rounded-full blur-3xl pointer-events-none" />
                    <div className="max-w-2xl relative z-10">
                      <div className="flex items-center gap-2 mb-4 bg-white/10 px-3.5 py-1.5 rounded-full w-fit">
                        <Sparkles className="w-4 h-4 text-primary-fixed" />
                        <span className="text-xs font-black uppercase tracking-wider text-primary-fixed">Feeling Adventurous?</span>
                      </div>
                      <h3 className="font-display text-2xl md:text-3xl font-black mb-3">
                        Let LeftoverChef Surprise You!
                      </h3>
                      <p className="text-sm md:text-base text-on-primary/80 leading-relaxed font-medium">
                        Don't waste time planning. We will pick a delicious, eco-conscious recipe from our collection based on smart cooking guidelines. Click below to experience culinary magic!
                      </p>
                    </div>
                    <button
                      onClick={triggerSurpriseRecipe}
                      className="bg-secondary-container text-on-secondary-container hover:bg-secondary-container/90 px-8 py-4.5 rounded-full font-display font-extrabold text-sm md:text-base tracking-wide flex items-center gap-2 shadow-lg transition-all hover:scale-[1.03] active:scale-95 flex-shrink-0 relative z-10 cursor-pointer"
                    >
                      <Sparkles className="w-5 h-5" />
                      <span>Magic Recipe Builder</span>
                    </button>
                  </div>
                </div>
              </section>

              {/* THE WASTE CALCULATOR */}
              <section className="mb-16">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                  
                  {/* Left Column Input */}
                  <div className="lg:col-span-6 bg-white rounded-[32px] p-8 md:p-10 border border-outline-variant/20 recipe-card-shadow flex flex-col justify-between">
                    <div>
                      <h2 className="font-display text-2xl md:text-3xl font-extrabold text-on-surface mb-3">
                        The Waste Calculator
                      </h2>
                      <p className="text-sm md:text-base text-on-surface-variant leading-relaxed font-medium mb-8">
                        The average household wastes about 18-25% of the food they buy. See how much money and food weight you can save by simply cooking with leftovers!
                      </p>

                      <div className="space-y-8">
                        {/* Household size */}
                        <div className="flex flex-col gap-3">
                          <div className="flex justify-between items-center">
                            <label className="text-sm font-bold text-on-surface-variant flex items-center gap-2">
                              <Users className="w-4 h-4 text-primary" />
                              <span>Household Size</span>
                            </label>
                            <span className="font-display font-black text-lg text-primary">{householdSize} {householdSize === 1 ? "person" : "people"}</span>
                          </div>
                          <input 
                            type="range" 
                            min="1" 
                            max="10" 
                            value={householdSize} 
                            onChange={(e) => setHouseholdSize(parseInt(e.target.value))}
                            className="w-full h-2 bg-surface-container rounded-lg appearance-none cursor-pointer accent-primary"
                          />
                        </div>

                        {/* Weekly Grocery Spend */}
                        <div className="flex flex-col gap-3">
                          <div className="flex justify-between items-center">
                            <label className="text-sm font-bold text-on-surface-variant flex items-center gap-2">
                              <DollarSign className="w-4 h-4 text-primary" />
                              <span>Weekly Grocery Spend</span>
                            </label>
                            <span className="font-display font-black text-lg text-primary">${weeklySpend}</span>
                          </div>
                          <div className="relative">
                            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-outline font-extrabold">$</span>
                            <input 
                              type="number" 
                              min="10" 
                              max="1000"
                              value={weeklySpend} 
                              onChange={(e) => setWeeklySpend(Math.max(0, parseInt(e.target.value) || 0))}
                              className="w-full bg-surface-container-low border border-outline-variant/30 rounded-xl py-3 pl-8 pr-4 font-display font-extrabold text-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/25"
                            />
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="mt-8 pt-6 border-t border-outline-variant/10">
                      <p className="text-xs text-outline font-semibold leading-relaxed">
                        *Estimates are calculated using standard USDA research statistics indicating average family waste levels of roughly 18%.
                      </p>
                    </div>
                  </div>

                  {/* Right Column Results */}
                  <div className="lg:col-span-6 bg-primary-container/10 border border-primary-container/20 rounded-[32px] p-8 md:p-10 flex flex-col justify-between">
                    <div>
                      <span className="text-[10px] text-primary uppercase font-black tracking-widest block mb-1">Your Estimate</span>
                      <h3 className="font-display text-xl font-extrabold text-on-surface mb-8">Estimated Annual Savings</h3>

                      <div className="space-y-8">
                        {/* Saving dollars */}
                        <div>
                          <div className="flex items-baseline gap-2 mb-1">
                            <span className="font-display text-4xl md:text-5xl lg:text-6xl font-black text-primary tracking-tight">
                              ${estimatedSavingsYearly.toLocaleString()}
                            </span>
                            <span className="text-sm font-bold text-on-surface-variant">/ year</span>
                          </div>
                          <p className="text-sm text-on-surface-variant font-semibold">Saved in grocery budget by using leftovers.</p>
                        </div>

                        {/* Saving pounds */}
                        <div className="pt-6 border-t border-outline-variant/15">
                          <div className="flex items-baseline gap-2 mb-1">
                            <span className="font-display text-3xl md:text-4xl font-extrabold text-primary tracking-tight">
                              {poundsDivertedYearly.toLocaleString()} lbs
                            </span>
                            <span className="text-sm font-semibold text-on-surface-variant">of food waste</span>
                          </div>
                          <p className="text-sm text-on-surface-variant font-semibold">Diverted away from municipal landfills annually.</p>
                        </div>
                      </div>

                      <div className="mt-8 p-4 bg-white/70 backdrop-blur-md rounded-2xl border border-primary-container/10 flex items-start gap-3">
                        <Leaf className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                        <p className="text-xs text-on-surface-variant font-semibold italic leading-relaxed">
                          "That's enough to plant {Math.round(householdSize * 4.5)} trees and save enough landfill methane emissions to charge {Math.round(weeklySpend * 2.8)} mobile smartphones!"
                        </p>
                      </div>
                    </div>

                    <button 
                      onClick={() => setCalculatorPlanOpen(true)}
                      className="mt-8 w-full bg-primary text-on-primary py-4 rounded-xl font-display font-bold text-sm md:text-base hover:bg-on-primary-fixed-variant transition-all shadow-sm hover:scale-[1.01] cursor-pointer text-center"
                    >
                      Personalize My Plan
                    </button>
                  </div>

                </div>
              </section>

              {/* COLLECTIVE IMPACT STATS */}
              <section className="mb-16">
                <div className="text-center max-w-2xl mx-auto mb-10">
                  <h2 className="font-display text-2xl md:text-3xl font-extrabold text-on-surface mb-2">
                    Collective Impact
                  </h2>
                  <p className="text-sm text-on-surface-variant font-semibold">
                    Our growing community is cooking healthy meals and changing the food system.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                  <div className="p-6 bg-white rounded-2xl border border-primary/20 shadow-sm text-center">
                    <span className="font-display text-3xl md:text-4xl font-black text-primary block mb-1">45,200+</span>
                    <span className="text-xs font-black text-primary uppercase tracking-widest block mb-2">Recipes Created</span>
                    <p className="text-xs text-on-surface-variant font-medium leading-relaxed">Delicious meals concocted purely out of leftover ingredients.</p>
                  </div>
                  <div className="p-6 bg-white rounded-2xl border border-secondary-container/30 shadow-sm text-center">
                    <span className="font-display text-3xl md:text-4xl font-black text-on-secondary-container block mb-1">$2.4M</span>
                    <span className="text-xs font-black text-on-secondary-container uppercase tracking-widest block mb-2">Community Savings</span>
                    <p className="text-xs text-on-surface-variant font-medium leading-relaxed">Preserved inside the grocery budgets of our green kitchen advocates.</p>
                  </div>
                  <div className="p-6 bg-white rounded-2xl border-2 border-primary/40 shadow-sm text-center relative overflow-hidden">
                    <div className="absolute top-0 right-0 bg-primary text-on-primary text-[8px] font-bold px-2.5 py-0.5 rounded-bl">Active</div>
                    <span className="font-display text-3xl md:text-4xl font-black text-primary block mb-1">128 Tons</span>
                    <span className="text-xs font-black text-primary uppercase tracking-widest block mb-2">Food Diverted</span>
                    <p className="text-xs text-on-surface-variant font-medium leading-relaxed">Saved from spoiling in landfill bins to support atmosphere health.</p>
                  </div>
                </div>

                {/* Progress bar */}
                <div className="bg-surface-container-low rounded-3xl p-6 md:p-8 border border-outline-variant/20">
                  <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-4">
                    <div>
                      <h3 className="font-display font-extrabold text-base text-on-surface flex items-center gap-2">
                        <Activity className="w-4 h-4 text-primary" />
                        <span>Monthly Goal Progress</span>
                      </h3>
                      <p className="text-xs text-on-surface-variant font-medium">Community targets to rescue 5.0 Tons of food waste during June.</p>
                    </div>
                    <div className="flex items-baseline gap-1.5 self-end md:self-auto">
                      <span className="font-display text-xl font-black text-primary">4.2</span>
                      <span className="text-xs text-on-surface-variant">/ 5.0 Tons Rescued (84%)</span>
                    </div>
                  </div>
                  <div className="w-full h-4 bg-surface-container-highest rounded-full overflow-hidden relative">
                    <div className="h-full bg-primary rounded-full transition-all duration-1000" style={{ width: "84%" }}></div>
                  </div>
                  <div className="flex justify-between items-center mt-6">
                    <span className="text-xs text-on-surface-variant font-bold">Excellent job, cooks! Almost there!</span>
                    <button 
                      onClick={() => alert("Success! Shared your recipe's impact to your feed.")}
                      className="text-xs font-extrabold text-primary hover:underline flex items-center gap-1 cursor-pointer"
                    >
                      <Share2 className="w-3.5 h-3.5" />
                      <span>Share Your Success</span>
                    </button>
                  </div>
                </div>
              </section>

              {/* Ready to transform? CTA Section */}
              <section className="bg-primary/5 rounded-[32px] p-8 md:p-12 border border-primary/10 text-center max-w-4xl mx-auto mb-10">
                <h3 className="font-display text-2xl md:text-3xl font-extrabold text-on-surface mb-3">
                  Ready to transform your kitchen?
                </h3>
                <p className="text-sm md:text-base text-on-surface-variant leading-relaxed font-semibold max-w-xl mx-auto mb-8">
                  Get daily zero-waste tips, invite your family, and coordinate your grocery list to stop throwing money in the trash bin.
                </p>
                <div className="flex flex-wrap justify-center gap-4">
                  <button 
                    onClick={() => setActiveTab("home")}
                    className="bg-primary text-on-primary font-display font-bold py-3 px-8 rounded-full shadow hover:scale-[1.02] transition-all cursor-pointer"
                  >
                    Get Started Free
                  </button>
                  <button 
                    onClick={() => alert("Sustainability resources & weekly articles are coming soon to LeftoverChef!")}
                    className="bg-surface-container-highest hover:bg-surface-variant text-on-surface font-display font-bold py-3 px-8 rounded-full transition-all cursor-pointer"
                  >
                    Learn More
                  </button>
                </div>
              </section>
            </motion.div>
          )}

          {/* TAB 4: ACCOUNT SUMMARY (USER DASHBOARD) */}
          {activeTab === "dashboard" && (
            <motion.div
              key="dashboard-screen"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35 }}
              className="w-full"
            >
              {/* Profile Welcome Header */}
              <section className="mb-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider">Chef Account</span>
                    <span className="text-xs text-outline font-semibold">Active Member since Jan 2026</span>
                  </div>
                  <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-extrabold text-on-surface tracking-tight">
                    Welcome back, Chef Julian!
                  </h1>
                  <p className="text-sm md:text-base text-on-surface-variant font-medium mt-1">
                    Your kitchen is currently helping save <span className="text-primary font-bold">4.2kg of CO2 today</span>. Keep it up!
                  </p>
                </div>
                <div className="flex items-center gap-4 bg-white p-4 rounded-2xl border border-outline-variant/20 shadow-sm">
                  <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center font-display font-black text-lg">
                    JS
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-sm text-on-surface">Julian S.</h4>
                    <span className="text-xs text-primary font-semibold">Level 4 Waste Fighter</span>
                  </div>
                </div>
              </section>

              {/* MAIN BENTO LAYOUT */}
              <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
                
                {/* Stats cards columns (col-span-4) */}
                <div className="lg:col-span-4 flex flex-col gap-6">
                  {/* Stats 1: Recipes Cooked */}
                  <div className="bg-primary-container/15 border border-primary-container/30 rounded-[28px] p-8 recipe-card-shadow flex flex-col justify-between h-[180px]">
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-black uppercase tracking-wider text-primary">Recipes Cooked</span>
                      <Award className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <span className="font-display text-5xl font-black text-primary block leading-none mb-1">124</span>
                      <div className="flex items-center gap-1.5">
                        <span className="bg-primary/10 text-primary text-[10px] font-extrabold px-2 py-0.5 rounded-full">+12 this month</span>
                        <span className="text-[10px] text-on-surface-variant font-medium">zero-waste creations</span>
                      </div>
                    </div>
                  </div>

                  {/* Stats 2: Pounds Saved */}
                  <div className="bg-[#fff9f1] border border-secondary-container/20 rounded-[28px] p-8 recipe-card-shadow flex flex-col justify-between h-[180px]">
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-black uppercase tracking-wider text-on-secondary-container">Pounds Saved</span>
                      <Activity className="w-5 h-5 text-on-secondary-container" />
                    </div>
                    <div>
                      <span className="font-display text-5xl font-black text-on-secondary-container block leading-none mb-1">86.4</span>
                      <div className="flex items-center gap-1.5">
                        <span className="bg-secondary-container/10 text-on-secondary-container text-[10px] font-extrabold px-2 py-0.5 rounded-full">Equivalent to 15 meals</span>
                        <span className="text-[10px] text-on-surface-variant font-medium">kept out of landfill</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Your Pantry widget (col-span-8) */}
                <div className="lg:col-span-8 bg-white rounded-[28px] p-8 border border-outline-variant/20 recipe-card-shadow flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-center mb-6">
                      <h3 className="font-display text-lg md:text-xl font-extrabold text-on-surface flex items-center gap-2">
                        <Bookmark className="w-5 h-5 text-primary" />
                        <span>Your Pantry Tracker</span>
                      </h3>
                      <button 
                        onClick={() => alert("To bulk-edit your inventory, drag items or use scanner. Coming soon!")}
                        className="text-xs font-bold text-outline hover:text-primary hover:underline cursor-pointer"
                      >
                        Edit All
                      </button>
                    </div>

                    {/* Status Feedback */}
                    {pantryStatusMessage && (
                      <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold rounded-lg p-3 mb-4 flex items-center gap-1.5">
                        <Check className="w-4 h-4 text-emerald-600" />
                        <span>{pantryStatusMessage}</span>
                      </div>
                    )}

                    {/* Pantry List */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                      {pantryItems.map((item) => (
                        <div 
                          key={item.id} 
                          className="p-4 rounded-xl border border-outline-variant/15 bg-background flex justify-between items-center group transition-colors hover:bg-surface-container-lowest"
                        >
                          <div className="flex items-start gap-3">
                            <div className="mt-1">
                              {item.isExpiring ? (
                                <span className="w-2.5 h-2.5 rounded-full bg-error flex" />
                              ) : item.isLow ? (
                                <span className="w-2.5 h-2.5 rounded-full bg-secondary-container flex" />
                              ) : (
                                <span className="w-2.5 h-2.5 rounded-full bg-primary flex" />
                              )}
                            </div>
                            <div>
                              <h4 className="font-display font-extrabold text-sm text-on-surface leading-tight">
                                {item.name}
                              </h4>
                              <p className="text-xs text-outline font-medium mt-0.5">
                                {item.amount} • added {item.added}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center gap-2">
                            <span className={`px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-wider border ${item.bg}`}>
                              {item.isExpiring ? "Use Today" : item.isLow ? "Low Stock" : "Stable"}
                            </span>
                            <button 
                              onClick={() => handleRemovePantryItem(item.id)}
                              className="text-outline/40 hover:text-error p-1 rounded-md hover:bg-error/5 transition-colors cursor-pointer"
                              title="Delete pantry item"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Add Pantry Item Form */}
                  <form onSubmit={handleAddPantryItem} className="grid grid-cols-1 md:grid-cols-12 gap-3 pt-6 border-t border-outline-variant/10">
                    <div className="md:col-span-6">
                      <input 
                        type="text" 
                        required
                        placeholder="Ingredient Name (e.g. Avocado)" 
                        value={newPantryName}
                        onChange={(e) => setNewPantryName(e.target.value)}
                        className="w-full bg-surface-container-low border border-outline-variant/30 rounded-xl px-4 py-2.5 text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary"
                      />
                    </div>
                    <div className="md:col-span-4">
                      <input 
                        type="text" 
                        placeholder="Amount (e.g. 2 pieces)" 
                        value={newPantryAmount}
                        onChange={(e) => setNewPantryAmount(e.target.value)}
                        className="w-full bg-surface-container-low border border-outline-variant/30 rounded-xl px-4 py-2.5 text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary"
                      />
                    </div>
                    <div className="md:col-span-2">
                      <button 
                        type="submit"
                        className="w-full bg-primary text-on-primary py-2.5 px-4 rounded-xl text-xs font-bold hover:bg-on-primary-fixed-variant transition-all cursor-pointer flex items-center justify-center gap-1"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Add</span>
                      </button>
                    </div>
                  </form>
                </div>
              </section>

              {/* SAVED RECIPES & COOKED IT AGAIN ROW */}
              <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
                
                {/* Saved Recipes List (col-span-7) */}
                <div className="lg:col-span-7">
                  <div className="flex justify-between items-center mb-6">
                    <h3 className="font-display text-lg md:text-xl font-extrabold text-on-surface">
                      Saved Recipes (2)
                    </h3>
                    <button 
                      onClick={() => alert("Opening saved index. Your saved receipts represent 42 bookmark stars.")}
                      className="text-xs font-bold text-primary hover:underline cursor-pointer"
                    >
                      View all 42
                    </button>
                  </div>

                  {/* Saved recipes cards */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {SAMPLE_RECIPES.filter(r => r.id === "frittata" || r.id === "apple_bake").map((recipe) => (
                      <div 
                        key={recipe.id}
                        onClick={() => openRecipeDetails(recipe)}
                        className="bg-white rounded-2xl overflow-hidden recipe-card-shadow border border-outline-variant/10 hover:border-primary/20 transition-all cursor-pointer group"
                      >
                        <div className="relative h-36 bg-surface-variant overflow-hidden">
                          <img 
                            src={recipe.image} 
                            alt={recipe.title} 
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            referrerPolicy="no-referrer"
                          />
                          <div className="absolute top-3 right-3 bg-white/90 p-1.5 rounded-full text-error shadow-sm">
                            <Heart className="w-4 h-4 fill-error text-error" />
                          </div>
                        </div>
                        <div className="p-4">
                          <span className="text-[9px] font-black uppercase tracking-widest text-primary block mb-1">
                            {recipe.tags[0]} • {recipe.cookTime}
                          </span>
                          <h4 className="font-display font-black text-sm text-on-surface group-hover:text-primary transition-colors leading-tight mb-2">
                            {recipe.title}
                          </h4>
                          <p className="text-[11px] text-on-surface-variant font-medium leading-relaxed line-clamp-2">
                            {recipe.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Cooked It Again & Star Metrics (col-span-5) */}
                <div className="lg:col-span-5 bg-white rounded-[28px] p-8 border border-outline-variant/20 recipe-card-shadow flex flex-col justify-between">
                  <div>
                    <h3 className="font-display text-lg md:text-xl font-extrabold text-on-surface mb-6">
                      Cooked It Again History
                    </h3>

                    <div className="space-y-5">
                      {/* Item 1 */}
                      <div className="flex justify-between items-start pb-4 border-b border-outline-variant/10">
                        <div>
                          <h4 className="font-display font-extrabold text-sm text-on-surface">Midnight Fried Rice</h4>
                          <p className="text-xs text-outline font-medium mt-0.5">Cooked 3 times this week</p>
                        </div>
                        <div className="flex gap-0.5 text-amber-500">
                          {"★★★★★".split("").map((star, i) => (
                            <span key={i} className="text-xs">★</span>
                          ))}
                        </div>
                      </div>

                      {/* Item 2 */}
                      <div className="flex justify-between items-start pb-4 border-b border-outline-variant/10">
                        <div>
                          <h4 className="font-display font-extrabold text-sm text-on-surface">End-of-Jar Pesto Bake</h4>
                          <p className="text-xs text-outline font-medium mt-0.5">Cooked yesterday</p>
                        </div>
                        <button 
                          onClick={() => alert("Added custom note: 'Remember to bake slightly longer for bread pieces to crunchy.'")}
                          className="text-[10px] bg-primary/10 hover:bg-primary/20 text-primary font-bold px-2.5 py-1 rounded-full cursor-pointer"
                        >
                          + Add Note
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Quoted Tip */}
                  <div className="mt-6 p-4 bg-primary-container/10 border-l-4 border-primary rounded-r-xl">
                    <p className="text-xs text-on-surface-variant font-semibold italic leading-relaxed">
                      "Julian's tip: Adding a splash of balsamic or rice vinegar to the fried rice really helps the old veggies pop and cuts through the oil!"
                    </p>
                  </div>
                </div>

              </section>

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
            onClick={closeRecipeDetails}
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
                className="absolute top-4 right-4 z-50 bg-black/50 hover:bg-black/70 md:bg-white/90 md:hover:bg-white text-white md:text-on-surface p-2.5 rounded-full shadow-lg transition-all cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Scrollable Modal Content */}
              <div className="overflow-y-auto flex-grow p-6 md:p-10">
                
                {/* Header breadcrumb & info */}
                <div className="flex items-center gap-2 mb-4 text-on-surface-variant font-semibold text-xs md:text-sm">
                  <span className="cursor-pointer" onClick={closeRecipeDetails}>Recipes</span>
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
                          ) : selectedRecipe.id === "frittata" ? (
                            <>
                              {[
                                "5-6 Whisked Farm-Fresh Eggs",
                                "1 cup Leftover Roasted Veggie Scraps",
                                "1/2 chopped Red or White Onion",
                                "1 cup spinach leaves",
                                "1/4 cup shredded Cheddar or Feta scraps",
                                "1 tbsp olive oil",
                                "Salt & black pepper to taste"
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
                          ) : selectedRecipe.id === "apple_bake" ? (
                            <>
                              {[
                                "4 cups Stale Bread, cut in cubes",
                                "2 soft or bruised apples, sliced",
                                "2 cups Milk or Cream",
                                "3 eggs, beaten",
                                "1 tsp Cinnamon spice",
                                "1/3 cup Brown Sugar or Maple Syrup",
                                "Pinch of salt"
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
                  className="bg-primary text-on-primary font-bold py-2 px-6 rounded-full text-sm shadow-sm cursor-pointer"
                >
                  Close Recipe
                </button>
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* BREAD TUTORIAL MODAL (INTERACTIVE EXPANSION) */}
      <AnimatePresence>
        {breadTutorialOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex justify-center items-center p-4"
            onClick={() => setBreadTutorialOpen(false)}
          >
            <motion.div 
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              className="bg-background max-w-lg w-full p-8 rounded-[28px] border border-outline-variant/30 shadow-2xl relative"
              onClick={(e) => e.stopPropagation()}
            >
              <button 
                onClick={() => setBreadTutorialOpen(false)}
                className="absolute top-4 right-4 text-outline hover:text-on-surface cursor-pointer p-1"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="flex items-center gap-2.5 text-amber-800 mb-4">
                <Flame className="w-5 h-5 text-amber-700" />
                <h3 className="font-display font-extrabold text-xl">The Bread Revival Tutorial</h3>
              </div>
              <p className="text-sm text-on-surface-variant font-medium leading-relaxed mb-6">
                When bread gets stale, the starch recrystallizes, locking water out. We can easily reverse this process using basic heat and moisture:
              </p>
              <ol className="space-y-4 text-sm text-on-surface-variant font-semibold">
                <li className="flex gap-3">
                  <span className="w-6 h-6 rounded-full bg-amber-100 text-amber-900 flex items-center justify-center font-bold text-xs flex-shrink-0">1</span>
                  <span><strong>Mist or Run Water:</strong> Run the stale baguette under cold tap water briefly. Yes, get it damp! (For sliced bread, just spray a few drops of water).</span>
                </li>
                <li className="flex gap-3">
                  <span className="w-6 h-6 rounded-full bg-amber-100 text-amber-900 flex items-center justify-center font-bold text-xs flex-shrink-0">2</span>
                  <span><strong>Preheat Oven:</strong> Bring your oven or toaster oven to 350°F (180°C).</span>
                </li>
                <li className="flex gap-3">
                  <span className="w-6 h-6 rounded-full bg-amber-100 text-amber-900 flex items-center justify-center font-bold text-xs flex-shrink-0">3</span>
                  <span><strong>Bake It:</strong> Place the damp bread directly on the wire rack. Bake for 5-10 minutes. The moisture inside will turn to steam, gelatinizing the starches to make the interior fluffy, while the dry heat crisps the crust!</span>
                </li>
              </ol>
              <button 
                onClick={() => setBreadTutorialOpen(false)}
                className="mt-8 w-full bg-primary text-on-primary py-3 rounded-xl text-sm font-bold cursor-pointer"
              >
                Got It, Thanks!
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* WASTE PLAN TAILORED POPUP */}
      <AnimatePresence>
        {calculatorPlanOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex justify-center items-center p-4"
            onClick={() => setCalculatorPlanOpen(false)}
          >
            <motion.div 
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              className="bg-background max-w-xl w-full p-8 rounded-[28px] border border-outline-variant/30 shadow-2xl relative"
              onClick={(e) => e.stopPropagation()}
            >
              <button 
                onClick={() => setCalculatorPlanOpen(false)}
                className="absolute top-4 right-4 text-outline hover:text-on-surface cursor-pointer p-1"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="flex items-center gap-2 text-primary mb-4">
                <Leaf className="w-5 h-5" />
                <h3 className="font-display font-extrabold text-xl">Julian's Tailored Waste Reduction Plan</h3>
              </div>
              <p className="text-sm text-on-surface-variant font-medium leading-relaxed mb-6">
                Based on your household of <strong>{householdSize} people</strong> spending <strong>${weeklySpend}/week</strong> on groceries, here is your curated strategic action plan:
              </p>
              
              <div className="space-y-4 mb-6">
                <div className="p-4 bg-primary/5 rounded-xl border border-primary/10">
                  <h4 className="text-xs font-black uppercase text-primary tracking-wider mb-1">Target 1: Keep Spinach Dry</h4>
                  <p className="text-xs text-on-surface-variant font-semibold">Spinach wilts because of condensation. Store it with a paper towel in a sealed box to double its lifetime!</p>
                </div>
                <div className="p-4 bg-secondary-container/5 rounded-xl border border-secondary-container/10">
                  <h4 className="text-xs font-black uppercase text-on-secondary-container tracking-wider mb-1">Target 2: Freeze Onions & Peppers</h4>
                  <p className="text-xs text-on-surface-variant font-semibold">Chop half-used onions and bell peppers and store them in reusable freezer bags. Great for instant stir-fries!</p>
                </div>
                <div className="p-4 bg-primary-container/15 rounded-xl border border-primary/10">
                  <h4 className="text-xs font-black uppercase text-primary tracking-wider mb-1">Estimated Annual Return</h4>
                  <p className="text-xs font-black text-primary">Your tailored plan saves you ~${estimatedSavingsYearly} and keeps {poundsDivertedYearly} lbs of trash from filling up landfill containers!</p>
                </div>
              </div>

              <div className="flex gap-3">
                <button 
                  onClick={() => {
                    alert("Zero Waste Shopping Checklist saved! Check your email or mobile notification.");
                    setCalculatorPlanOpen(false);
                  }}
                  className="flex-grow bg-primary text-on-primary py-3 rounded-xl text-sm font-bold cursor-pointer"
                >
                  Save Checklist
                </button>
                <button 
                  onClick={() => setCalculatorPlanOpen(false)}
                  className="bg-surface-container-highest hover:bg-surface-variant text-on-surface py-3 px-6 rounded-xl text-sm font-bold cursor-pointer"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* FLOATING ACTION BUTTON (Surprise Me / Magic Chef Assistant) */}
      <motion.button 
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={triggerSurpriseRecipe}
        className="fixed bottom-6 right-6 z-40 bg-primary hover:bg-on-primary-fixed-variant text-on-primary p-4 rounded-full shadow-2xl flex items-center justify-center gap-2.5 border border-primary-container/20 cursor-pointer group"
        title="Surprise me with a random zero-waste recipe!"
      >
        <Sparkles className="w-5 h-5 text-primary-fixed animate-spin-slow group-hover:rotate-12 transition-all" />
        <span className="text-xs font-black uppercase tracking-wider hidden md:inline pr-1">Surprise Me!</span>
      </motion.button>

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
              className="text-on-surface-variant hover:text-primary underline decoration-2 underline-offset-4 transition-all duration-200 text-xs font-bold cursor-pointer bg-transparent border-none"
            >
              About Us
            </button>
            <button 
              onClick={() => {
                setActiveTab("tips");
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="text-on-surface-variant hover:text-primary underline decoration-2 underline-offset-4 transition-all duration-200 text-xs font-bold cursor-pointer bg-transparent border-none"
            >
              Sustainability Guide
            </button>
            <button 
              onClick={() => alert("Feel free to contact us at support@leftoverchef.org. Let's make food conservation fun!")}
              className="text-on-surface-variant hover:text-primary underline decoration-2 underline-offset-4 transition-all duration-200 text-xs font-bold cursor-pointer bg-transparent border-none"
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
