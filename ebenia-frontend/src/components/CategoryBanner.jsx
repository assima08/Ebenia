import { useEffect, useState } from 'react';

function CategoryBanner() {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    fetch('https://localhost:7120/api/categories')
      .then(res => res.json())
      .then(data => setCategories(data))
      .catch(err => console.error('Erreur chargement catégories:', err));
  }, []);

  return (
    <section className="max-w-screen-xl mx-auto px-6 py-12">
      <div className="grid grid-cols-4 gap-4">
        {categories.map(category => (
          <a
            key={category.id}
            href={`/categorie/${category.id}`}
            className="relative overflow-hidden rounded-lg group"
          >
                        <img
            src={`https://localhost:7120${category.imagePath}`}
            alt={category.name}
            className="w-full h-80 object-cover transition-transform duration-300 group-hover:scale-105"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />

            <div className="absolute bottom-6 left-6 text-white">
              <h3 className="font-display text-2xl mb-1">
                {category.name}
              </h3>

              <p className="text-xs uppercase tracking-wide text-white/80">
                {category.description}
              </p>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}

export default CategoryBanner;