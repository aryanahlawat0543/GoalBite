import { useState, useMemo, useEffect } from "react";
import {
  Search, ChevronDown, ChevronUp, Check, ToggleLeft, ToggleRight,
  Beef, Wheat, Droplets, Leaf, X, Info, Filter,
  UtensilsCrossed, Milk, Sprout, Bird
} from "lucide-react";
import {
  FOODS,
  DIETARY_EXCLUSIONS,
  getDietaryLabel,
  getDietaryDescription,
  getAllowedFoods,
  type Food,
  type DietaryFilter,
  type IngredientPreferences,
} from "@/lib/foodDatabase";
import { useTheme } from "@/contexts/ThemeContext";

const DIETARY_OPTIONS: {
  key: DietaryFilter;
  icon: React.ElementType;
  color: string;
  activeClass: string;
}[] = [
  {
    key: "all",
    icon: UtensilsCrossed,
    color: "text-slate-600 dark:text-slate-400",
    activeClass: "bg-slate-800 border-slate-700 text-white dark:bg-slate-700 dark:border-slate-600",
  },
  {
    key: "vegetarian",
    icon: Milk,
    color: "text-emerald-600 dark:text-emerald-400",
    activeClass: "bg-emerald-50 dark:bg-emerald-900/30 border-emerald-200 dark:border-emerald-700 text-emerald-700 dark:text-emerald-300",
  },
  {
    key: "vegan",
    icon: Sprout,
    color: "text-teal-600 dark:text-teal-400",
    activeClass: "bg-teal-50 dark:bg-teal-900/30 border-teal-200 dark:border-teal-700 text-teal-700 dark:text-teal-300",
  },
  {
    key: "jain",
    icon: Bird,
    color: "text-cyan-600 dark:text-cyan-400",
    activeClass: "bg-cyan-50 dark:bg-cyan-900/30 border-cyan-200 dark:border-cyan-700 text-cyan-700 dark:text-cyan-300",
  },
];

const CATEGORIES: {
  key: Food["category"];
  label: string;
  icon: React.ElementType;
  accent: string;
  ring: string;
  bg: string;
  badge: string;
}[] = [
  {
    key: "protein",
    label: "Proteins",
    icon: Beef,
    accent: "text-purple-600 dark:text-purple-400",
    ring: "border-purple-200 dark:border-purple-800/50",
    bg: "bg-purple-50 dark:bg-purple-900/20",
    badge: "bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 border-purple-200 dark:border-purple-800/50",
  },
  {
    key: "carbs",
    label: "Carbs & Fruits",
    icon: Wheat,
    accent: "text-yellow-600 dark:text-yellow-400",
    ring: "border-yellow-200 dark:border-yellow-800/50",
    bg: "bg-yellow-50 dark:bg-yellow-900/20",
    badge: "bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-300 border-yellow-200 dark:border-yellow-800/50",
  },
  {
    key: "fats",
    label: "Healthy Fats",
    icon: Droplets,
    accent: "text-orange-600 dark:text-orange-400",
    ring: "border-orange-200 dark:border-orange-800/50",
    bg: "bg-orange-50 dark:bg-orange-900/20",
    badge: "bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300 border-orange-200 dark:border-orange-800/50",
  },
  {
    key: "vegetables",
    label: "Vegetables",
    icon: Leaf,
    accent: "text-emerald-600 dark:text-emerald-400",
    ring: "border-emerald-200 dark:border-emerald-800/50",
    bg: "bg-emerald-50 dark:bg-emerald-900/20",
    badge: "bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800/50",
  },
];

const TOGGLE_COLOR_CLASSES: Record<string, {
  container: string; icon: string; label: string; desc: string;
}> = {
  emerald: {
    container: "bg-emerald-50/50 dark:bg-emerald-900/20 border-emerald-200 dark:border-emerald-700/50",
    icon: "text-emerald-600 dark:text-emerald-400",
    label: "text-emerald-800 dark:text-emerald-300",
    desc: "text-emerald-600/80 dark:text-emerald-400/80",
  },
  amber: {
    container: "bg-amber-50/50 dark:bg-amber-900/20 border-amber-200 dark:border-amber-700/50",
    icon: "text-amber-600 dark:text-amber-400",
    label: "text-amber-800 dark:text-amber-300",
    desc: "text-amber-600/80 dark:text-amber-400/80",
  },
};

function Toggle({
  value, onChange, label, description, color = "emerald",
}: {
  value: boolean;
  onChange: (v: boolean) => void;
  label: string;
  description: string;
  color?: string;
}) {
  const { isDark } = useTheme();
  const ac = TOGGLE_COLOR_CLASSES[color] ?? TOGGLE_COLOR_CLASSES.emerald;

  return (
    <button
      type="button"
      onClick={() => onChange(!value)}
      className={`flex items-start gap-3 w-full text-left p-4 rounded-xl border transition-all duration-200 ${
        value
          ? ac.container
          : isDark
          ? "bg-card border-border hover:border-border/70"
          : "bg-white border-slate-200 hover:border-slate-300"
      }`}
    >
      {value ? (
        <ToggleRight className={`w-5 h-5 ${ac.icon} shrink-0 mt-0.5`} />
      ) : (
        <ToggleLeft className="w-5 h-5 text-muted-foreground shrink-0 mt-0.5" />
      )}
      <div className="flex-1 min-w-0">
        <p className={`text-sm font-semibold transition ${value ? ac.label : "text-foreground"}`}>
          {label}
        </p>
        <p className={`text-xs mt-1 leading-relaxed ${value ? ac.desc : "text-muted-foreground"}`}>
          {description}
        </p>
      </div>
    </button>
  );
}

function FoodChip({
  food, selected, accentBadge, onToggle,
}: {
  food: Food;
  selected: boolean;
  accentBadge: string;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className={`flex items-center gap-3 w-full px-3 py-2.5 rounded-xl border transition-all text-left shadow-sm ${
        selected
          ? `${accentBadge} shadow-none border-current/30 ring-1 ring-current/20`
          : "bg-card border-border text-foreground hover:border-border/70 hover:bg-muted/50"
      }`}
    >
      <div
        className={`w-4 h-4 rounded flex items-center justify-center shrink-0 border transition-all ${
          selected ? "bg-current/20 border-current" : "border-border bg-card"
        }`}
      >
        {selected && <Check className="w-3 h-3 stroke-[3]" />}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold truncate">{food.name}</p>
        <p className={`text-xs ${selected ? 'opacity-80' : 'text-muted-foreground'}`}>
          {food.calories} kcal / {food.servingSize}
          {food.servingUnit === "g" || food.servingUnit === "ml" ? food.servingUnit : ` ${food.servingUnit}`}
        </p>
      </div>
    </button>
  );
}

function CategoryGroup({
  cat, foods, selectedIds, onToggleFood, onSelectAll, onClearAll,
}: {
  cat: (typeof CATEGORIES)[number];
  foods: Food[];
  selectedIds: string[];
  onToggleFood: (id: string) => void;
  onSelectAll: (ids: string[]) => void;
  onClearAll: (ids: string[]) => void;
}) {
  const [open, setOpen] = useState(true);
  const Icon = cat.icon;
  const selectedInCat = foods.filter((f) => selectedIds.includes(f.id)).length;

  return (
    <div className={`border rounded-2xl overflow-hidden ${cat.ring} bg-card shadow-sm`}>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className={`w-full flex items-center gap-3 px-5 py-4 hover:bg-muted/50 dark:hover:bg-muted/30 transition-colors ${
          open ? `border-b ${cat.ring} bg-muted/30 dark:bg-muted/20` : ''
        }`}
      >
        <div className={`w-10 h-10 rounded-xl ${cat.bg} flex items-center justify-center shrink-0 border ${cat.ring}`}>
          <Icon className={`w-5 h-5 ${cat.accent}`} />
        </div>
        <div className="flex-1 text-left">
          <span className="text-base font-semibold text-foreground">{cat.label}</span>
        </div>
        <div className="flex items-center gap-3">
          {selectedInCat > 0 && (
            <span className={`text-xs px-2.5 py-0.5 rounded-full border font-medium ${cat.badge}`}>
              {selectedInCat}/{foods.length}
            </span>
          )}
          <div className="w-8 h-8 rounded-full flex items-center justify-center bg-card border border-border text-muted-foreground">
            {open ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </div>
        </div>
      </button>

      {open && (
        <div className="p-5">
          <div className="flex items-center gap-2 mb-4 bg-muted/50 dark:bg-muted/30 px-3 py-2 rounded-lg border border-border">
            <button
              type="button"
              onClick={() => onSelectAll(foods.map((f) => f.id))}
              className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 dark:hover:text-emerald-300 transition px-2 py-1 rounded-md hover:bg-emerald-50 dark:hover:bg-emerald-900/20"
            >
              Select all
            </button>
            <span className="text-border">|</span>
            <button
              type="button"
              onClick={() => onClearAll(foods.map((f) => f.id))}
              className="text-xs font-semibold text-muted-foreground hover:text-foreground transition px-2 py-1 rounded-md hover:bg-muted"
            >
              Clear
            </button>
          </div>

          {foods.length === 0 ? (
            <div className="text-center py-6 bg-muted/40 rounded-xl border border-dashed border-border">
              <p className="text-sm text-muted-foreground">No results in this category.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {foods.map((food) => (
                <FoodChip
                  key={food.id}
                  food={food}
                  selected={selectedIds.includes(food.id)}
                  accentBadge={cat.badge}
                  onToggle={() => onToggleFood(food.id)}
                />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

interface Props {
  prefs: IngredientPreferences;
  onChange: (prefs: IngredientPreferences) => void;
}

export default function IngredientsSelector({ prefs, onChange }: Props) {
  const [search, setSearch] = useState("");
  const { isDark } = useTheme();

  const { dietaryFilter, selectedIds, strictMode, allowFallback } = prefs;

  const allowedFoods = useMemo(() => getAllowedFoods(dietaryFilter), [dietaryFilter]);

  const visibleFoods = useMemo(() => {
    const q = search.toLowerCase().trim();
    if (!q) return allowedFoods;
    return allowedFoods.filter(
      (f) => f.name.toLowerCase().includes(q) || f.category.includes(q),
    );
  }, [allowedFoods, search]);

  useEffect(() => {
    const allowedSet = new Set(allowedFoods.map((f) => f.id));
    const cleaned = selectedIds.filter((id) => allowedSet.has(id));
    if (cleaned.length !== selectedIds.length) {
      onChange({ ...prefs, selectedIds: cleaned });
    }
  }, [dietaryFilter]);

  function setFilter(f: DietaryFilter) {
    const excluded = new Set(DIETARY_EXCLUSIONS[f]);
    const cleaned = selectedIds.filter((id) => !excluded.has(id));
    onChange({ ...prefs, dietaryFilter: f, selectedIds: cleaned });
  }

  function toggleFood(id: string) {
    const next = selectedIds.includes(id)
      ? selectedIds.filter((x) => x !== id)
      : [...selectedIds, id];
    onChange({ ...prefs, selectedIds: next });
  }

  function selectAll(ids: string[]) {
    onChange({ ...prefs, selectedIds: Array.from(new Set([...selectedIds, ...ids])) });
  }

  function clearAll(ids: string[]) {
    onChange({ ...prefs, selectedIds: selectedIds.filter((id) => !ids.includes(id)) });
  }

  function clearEverything() {
    onChange({ ...prefs, selectedIds: [] });
  }

  const excludedCount = DIETARY_EXCLUSIONS[dietaryFilter].length;

  const dietaryInfoCls = dietaryFilter === "all"
    ? isDark
      ? "bg-muted/50 border-border text-foreground"
      : "bg-slate-50 border-slate-200 text-slate-700"
    : dietaryFilter === "vegetarian"
    ? "bg-emerald-50/50 dark:bg-emerald-900/20 border-emerald-200 dark:border-emerald-800/50 text-emerald-800 dark:text-emerald-300"
    : dietaryFilter === "vegan"
    ? "bg-teal-50/50 dark:bg-teal-900/20 border-teal-200 dark:border-teal-800/50 text-teal-800 dark:text-teal-300"
    : "bg-cyan-50/50 dark:bg-cyan-900/20 border-cyan-200 dark:border-cyan-800/50 text-cyan-800 dark:text-cyan-300";

  return (
    <div className="space-y-8">

      <div>
        <div className="flex items-center gap-2 mb-4">
          <div className="w-8 h-8 rounded-lg bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
            <Filter className="w-4 h-4" />
          </div>
          <h3 className="text-base font-bold text-foreground">Dietary Filter</h3>
          <span className="text-xs font-medium text-muted-foreground bg-muted px-2 py-1 rounded-md ml-2">
            Applies to all plans
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
          {DIETARY_OPTIONS.map((opt) => {
            const active = dietaryFilter === opt.key;
            const excl = DIETARY_EXCLUSIONS[opt.key].length;
            const Icon = opt.icon;
            return (
              <button
                key={opt.key}
                type="button"
                onClick={() => setFilter(opt.key)}
                className={`relative flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all duration-200 ${
                  active
                    ? `${opt.activeClass} shadow-sm ring-2 ring-current/10`
                    : isDark
                    ? "bg-card border-border text-muted-foreground hover:border-border/70 hover:bg-muted/50"
                    : "bg-white border-slate-200 text-slate-600 hover:border-slate-300 hover:bg-slate-50"
                }`}
              >
                {active && (
                  <div className="absolute top-2 right-2 w-5 h-5 rounded-full bg-current/20 text-current flex items-center justify-center">
                    <Check className="w-3 h-3 stroke-[3]" />
                  </div>
                )}
                <Icon className={`w-8 h-8 ${active ? '' : opt.color}`} />
                <span className="text-sm font-bold">{getDietaryLabel(opt.key)}</span>
                {excl > 0 && (
                  <span className="text-xs font-medium opacity-70">
                    {excl} excluded
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <div className={`flex items-start gap-3 p-4 rounded-xl border text-sm shadow-sm ${dietaryInfoCls}`}>
          <Info className="w-5 h-5 shrink-0 mt-0.5 opacity-70" />
          <span className="font-medium leading-relaxed">{getDietaryDescription(dietaryFilter)}</span>
          {excludedCount > 0 && (
            <span className="ml-auto shrink-0 text-xs font-bold opacity-70 bg-card px-2 py-1 rounded-md border border-current/10">
              {allowedFoods.length}/{FOODS.length} available
            </span>
          )}
        </div>
      </div>

      <div className="h-px bg-border" />

      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-3">
            <h3 className="text-base font-bold text-foreground">Preferred Ingredients</h3>
            {selectedIds.length === 0 ? (
              <span className="text-sm font-medium text-muted-foreground bg-muted px-2 py-1 rounded-md">
                No preferences — all {allowedFoods.length} used equally
              </span>
            ) : (
              <span className="text-sm font-bold text-emerald-700 dark:text-emerald-300 bg-emerald-100 dark:bg-emerald-900/30 px-2.5 py-1 rounded-md">
                {selectedIds.length} selected
              </span>
            )}
          </div>

          {selectedIds.length > 0 && (
            <button
              type="button"
              onClick={clearEverything}
              className="flex items-center gap-1.5 text-sm font-semibold text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 hover:bg-red-50 dark:hover:bg-red-900/20 transition px-3 py-1.5 rounded-lg border border-red-100 dark:border-red-800/50 shadow-sm bg-card"
            >
              <X className="w-4 h-4" />
              Clear Selection
            </button>
          )}
        </div>

        {selectedIds.length > 0 && (
          <div className="flex gap-2 flex-wrap">
            {FOODS.filter((f) => selectedIds.slice(0, 8).includes(f.id)).map((f) => (
              <span
                key={f.id}
                className="text-xs font-semibold px-2.5 py-1 bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/50 rounded-lg shadow-sm"
              >
                {f.name}
              </span>
            ))}
            {selectedIds.length > 8 && (
              <span className="text-xs font-semibold px-2.5 py-1 bg-muted text-muted-foreground border border-border rounded-lg shadow-sm">
                +{selectedIds.length - 8} more
              </span>
            )}
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Toggle
          value={strictMode}
          onChange={(v) =>
            onChange({ ...prefs, strictMode: v, allowFallback: v ? false : allowFallback })
          }
          label="Strict Mode"
          description="Meal slots with no preferred food are skipped. Best when you've selected many ingredients."
          color="emerald"
        />
        <Toggle
          value={!strictMode && allowFallback}
          onChange={(v) => {
            if (strictMode) return;
            onChange({ ...prefs, allowFallback: v });
          }}
          label="Allow Fallback"
          description="If a slot has no preferred pick, use any allowed food and mark it as fallback."
          color="amber"
        />
      </div>

      {strictMode && (
        <div className="flex items-start gap-3 p-4 bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800/50 rounded-xl shadow-sm">
          <Info className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
          <p className="text-sm text-emerald-800 dark:text-emerald-300 leading-relaxed font-medium">
            <strong>Strict mode on.</strong> Only your preferred ingredients will appear. Select at least one Protein, Carb, and Vegetable for complete meals.
          </p>
        </div>
      )}
      {!strictMode && !allowFallback && selectedIds.length > 0 && (
        <div className="flex items-start gap-3 p-4 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800/50 rounded-xl shadow-sm">
          <Info className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
          <p className="text-sm text-amber-800 dark:text-amber-300 leading-relaxed font-medium">
            <strong>Fallback disabled.</strong> Categories with no preferred ingredient will be skipped — meals may be smaller than your calorie target.
          </p>
        </div>
      )}

      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder={`Search ${allowedFoods.length} allowed foods…`}
          className="w-full bg-card border border-border shadow-sm rounded-xl pl-12 pr-12 py-3.5 text-foreground placeholder:text-muted-foreground font-medium focus:outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 transition"
        />
        {search && (
          <button
            type="button"
            onClick={() => setSearch("")}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-6 h-6 bg-muted rounded-full flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted/70 transition"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      <div className="space-y-4">
        {CATEGORIES.map((cat) => {
          const foods = visibleFoods.filter((f) => f.category === cat.key);
          if (search && foods.length === 0) return null;
          return (
            <CategoryGroup
              key={cat.key}
              cat={cat}
              foods={foods}
              selectedIds={selectedIds}
              onToggleFood={toggleFood}
              onSelectAll={selectAll}
              onClearAll={clearAll}
            />
          );
        })}

        {visibleFoods.length === 0 && (
          <div className="text-center py-10 bg-muted/40 rounded-2xl border border-dashed border-border">
            <p className="text-muted-foreground font-medium">No foods match your search in this dietary filter.</p>
          </div>
        )}
      </div>
    </div>
  );
}
