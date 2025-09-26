const recipes = [
  { title: "Big and Juicy Wagyu Beef Cheeseburger", img: "https://images.unsplash.com/photo-1550547660-d9450f859349" },
  { title: "Fresh Lime Roasted Salmon with Ginger Sauce", img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836" },
  { title: "Strawberry Pancakes with Honey Syrup", img: "https://images.unsplash.com/photo-1502741338009-cac2772e18bc" },
  { title: "Chicken Meatballs with Cream Cheese", img: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092" },
];

export default function RecipesGrid() {
  return (
    <section className="px-8 py-12">
      <h2 className="text-2xl font-bold">Simple and tasty recipes</h2>
      <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8 mt-8">
        {recipes.map((recipe, i) => (
          <div key={i} className="rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition">
            <img src={recipe.img} alt={recipe.title} className="w-full h-48 object-cover" />
            <div className="p-4">
              <h3 className="font-semibold">{recipe.title}</h3>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
