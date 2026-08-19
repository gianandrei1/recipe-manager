export interface Recipe {
  id: string;
  title: string;
  image: string;
  category: string;
  cookingTime: string;
  servings: number;
  ingredients: string[];
  instructions: string[];
  isCustom?: boolean;
}
