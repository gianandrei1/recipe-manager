# Recipe Manager

A modern, responsive Recipe Manager application built with React, Vite, TypeScript, and Tailwind CSS. This application allows users to discover, manage, and interact with a curated list of recipes, as well as create their own custom recipes.

## Features
- **Browse & Search:** View a list of recipes and search by title or ingredient.
- **Categorization:** Filter recipes by categories (e.g., Breakfast, Main, Dessert).
- **Favorites:** Save recipes to your favorites for quick access.
- **Custom Recipes:** Add your own custom recipes with image URLs, ingredients, and instructions.
- **Interactive Details:** View detailed recipe information, scale ingredient servings, and rate recipes.
- **Persistence:** All user actions (favorites, ratings, custom recipes) are saved locally in the browser.

---

## Setup & Installation

### Prerequisites
- Node.js (v18 or higher recommended)
- npm or yarn

### 1. Clone the repository
```bash
git clone https://github.com/gianandrei1/recipe-manager.git
cd recipe-manager
```

### 2. Install dependencies
```bash
npm install
```

### 3. shadcn/ui Installation & Setup
This project utilizes UI concepts inspired by **shadcn/ui**. If you were to initialize or add more shadcn/ui components to this project, you would follow these steps:

1. Initialize shadcn/ui:
   ```bash
   npx shadcn-ui@latest init
   ```
2. Add specific components as needed (e.g., buttons, dialogs, cards):
   ```bash
   npx shadcn-ui@latest add button card dialog input
   ```
*(Note: Core components in this project have been custom-tailored with Tailwind CSS to strictly match the provided premium UI design specifications.)*

---

## How to Run the Application

To start the local development server:
```bash
npm run dev
```
Open your browser and navigate to `http://localhost:5173` to view the application.

To build the application for production:
```bash
npm run build
```

---

## List of shadcn/ui Components Used (Conceptual/Implemented)
The following component primitives are heavily utilized across the application:
- **Card**: Used for displaying individual recipes in the grid.
- **Dialog (Modal)**: Used for the Recipe Details view and the "Add New Recipe" form.
- **Button**: Used for actions like adding recipes, toggling favorites, scaling servings, and form submission.
- **Input / Textarea**: Used in the search bar and the custom recipe creation form.
- **Sheet / Sidebar**: Used for the desktop navigation sidebar and mobile responsive layouts.

---

## Data Source Approach
- **Mock Data (`recipes.json`)**: On the initial render, the application fetches a provided `recipes.json` file located in the `public/` directory. This acts as the source of truth for the default 15 sample recipes.
- **Local Storage Persistence**: To simulate a database and persist user data without a backend, the application uses the browser's `localStorage`. This includes:
  - `favorites`: An array of saved recipe IDs.
  - `customRecipes`: An array of user-generated recipe objects.
  - `ratings`: An object mapping recipe IDs to user ratings (1-5 stars).

---

## Screenshots

*(Below are placeholder areas for screenshots. To add screenshots, simply place your images in the repository and update the paths below).*

### Dashboard view
![Dashboard View](./screen.png)

### Recipe Details & Ingredient Scaling
![Recipe Details](./screen.png)

### Add Custom Recipe Modal
![Add Recipe Modal](./screen.png)

---
Thank you for the opportunity.

Best regards,  
Gian Andrei Gelay
