import { useEffect, useState } from 'react';

function CategoryForm() {
  const [categories, setCategories] = useState([]);
  const [formData, setFormData] = useState({
    categoryId: '',
    name: '',
    description: '',
  });
  const [imagePreview, setImagePreview] = useState(null);

  useEffect(() => {
    fetch('https://localhost:7120/api/categories')
      .then(res => res.json())
      .then(data => setCategories(data))
      .catch(err => console.error('Erreur chargement catégories:', err));
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) setImagePreview(URL.createObjectURL(file));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
    // fetch POST/PUT ici
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md bg-white rounded-xl shadow-md p-8">

        <h2 className="text-xl font-semibold text-center text-gray-800 mb-8">
          Modifier une catégorie
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">

          <div>
            <label htmlFor="category_select" className="block mb-1 text-sm font-medium text-gray-700">
              Catégorie existante
            </label>
            <select
              id="category_select"
              name="categoryId"
              value={formData.categoryId}
              onChange={handleChange}
              className="w-full border border-gray-300 text-gray-700 text-sm rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 px-3 py-2"
            >
              <option value="">Choisir une catégorie</option>
              {categories.map(category => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="category_name" className="block mb-1 text-sm font-medium text-gray-700">
              Nom
            </label>
            <input
              type="text"
              id="category_name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Entrer le nom"
              required
              className="w-full border border-gray-300 text-gray-700 text-sm rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 px-3 py-2 placeholder:text-gray-400"
            />
          </div>

          <div>
            <label htmlFor="category_description" className="block mb-1 text-sm font-medium text-gray-700">
              Description
            </label>
            <textarea
              id="category_description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Entrer la description"
              required
              rows={4}
              className="w-full border border-gray-300 text-gray-700 text-sm rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 px-3 py-2 placeholder:text-gray-400 resize-none"
            />
          </div>

          <div>
            <label className="block mb-1 text-sm font-medium text-gray-700">
              Image
            </label>
            <label
              htmlFor="avatar"
              className="flex flex-col items-center justify-center w-full border-2 border-dashed border-blue-300 rounded-md py-6 cursor-pointer hover:bg-blue-50 transition"
            >
              {imagePreview ? (
                <img src={imagePreview} alt="Aperçu" className="h-20 w-20 object-cover rounded mb-2" />
              ) : (
                <svg className="w-8 h-8 text-blue-500 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M12 12v9m0-9l-3 3m3-3l3 3" />
                </svg>
              )}
              <span className="text-sm text-blue-600 font-medium">
                {imagePreview ? "Changer l'image" : "Cliquer pour importer une image"}
              </span>
              <span className="text-xs text-gray-400 mt-1">PNG ou JPEG</span>
              <input
                type="file"
                id="avatar"
                name="avatar"
                accept="image/png, image/jpeg"
                onChange={handleFileChange}
                className="hidden"
              />
            </label>
          </div>

          <div className="flex justify-center pt-2">
            <button
              type="submit"
              className="bg-blue-600 text-white text-sm font-medium px-8 py-2.5 rounded-md hover:bg-blue-700 transition"
            >
              Submit
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}

export default CategoryForm;