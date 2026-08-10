import { useEffect, useState } from 'react';

function CategoriesList() {
    const [categories, setCategories] = useState([]);

    useEffect(() => {
        fetch('https://localhost:7120/api/categories')
            .then(res => res.json())
            .then(data => setCategories(data))
            .catch(err => console.error('Erreur chargement catégories:', err));
    }, []);

    return (
        <section>

            <table className="w-full text-sm text-left rtl:text-right text-body">
                <caption className="caption-top text-sm font-medium text-slate-500 pb-3 text-left">CATEGORIES</caption>
                <thead className="bg-neutral-secondary-soft border-b border-default">
                    <tr>
                        <th scope="col" className="px-6 py-3 font-medium">ID</th>
                        <th scope="col" className="px-6 py-3 font-medium">IMAGE</th>
                        <th scope="col" className="px-6 py-3 font-medium">Name</th>
                        <th scope="col" className="px-6 py-3 font-medium">Description</th>
                        <th scope="col" className="px-6 py-3 font-medium">Date</th>
                        <th scope="col" className="px-6 py-3 font-medium">EDIT</th>
                    </tr>
                </thead>
                <tbody>
                    {categories.map(category => (
                        <tr key={category.id}>

                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 border-b border-gray-200">
                                <a href={`/categorie/${category.id}`} className="hover:text-neutral-900 uppercase">
                                    {category.id}
                                </a>
                            </td>

                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 border-b border-gray-200">
                                <img
                                    className="size-12 object-cover transition-transform duration-300 hover:scale-110"
                                    src={`https://localhost:7120${category.imagePath}`}
                                    alt="Square image"
                                />
                            </td>
                            
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 border-b border-gray-200">
                                <a href={`/categorie/${category.id}`} className="hover:text-neutral-900 uppercase">
                                    {category.name}
                                </a>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 border-b border-gray-200">
                                <a href={`/categorie/${category.id}`} className="hover:text-neutral-900 uppercase">
                                    {category.description}
                                </a>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 border-b border-gray-200">
                                <a href={`/categorie/${category.id}`} className="hover:text-neutral-900 uppercase">
                                    {category.ceate_at}
                                </a>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 border-b border-gray-200">
                                <a href={`/categorie/${category.id}`} className="hover:text-neutral-900 uppercase">
                                    <i className="far fa-edit " style={{ fontSize: '36px' }}></i>
                                </a>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </section>
    );
}

export default CategoriesList;