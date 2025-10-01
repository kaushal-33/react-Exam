import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { deleteRecipe, fetchRecipe } from '../features/recipeSlice';
import { Link } from 'react-router-dom';
const Dashboard = () => {
    const dispatch = useDispatch();
    const recipeArr = useSelector(state => state.recipe.recipeList);
    const isLoading = useSelector(state => state.recipe.isLoading);
    useEffect(() => {
        dispatch(fetchRecipe());
    }, [])

    return (
        <section className='py-5'>
            <div className="container mx-auto">
                <div>
                    <Link to={"/add-recipe"} className='text-white bg-purple-700 hover:bg-purple-800 focus:outline-none focus:ring-4 focus:ring-purple-300 font-medium rounded-full text-sm px-5 py-2.5 text-center capitalize mb-2 '>add new recipe</Link>
                </div>

                <h2 className='capitalize text-3xl'>Recipes</h2>
                <div className='flex mt-5'>
                    {
                        isLoading ? "Loading" : recipeArr.map((recipe) => {
                            return <div key={recipe.id} className="max-w-sm p-6 bg-white border border-gray-200 rounded-lg shadow-sm ">
                                <h5 className="mb-2 text-2xl font-bold tracking-tight text-gray-900">{recipe.recipeName}</h5>
                                <p className="mb-3 font-normal text-gray-700">{recipe.ingredients}</p>
                                <button type="button" className="text-white bg-green-700 hover:bg-green-800 focus:outline-none focus:ring-4 focus:ring-green-300 font-medium rounded-full text-sm px-5 py-2.5 text-center me-2 mb-2">
                                    Edit
                                </button>
                                <button type="button" onClick={() => dispatch(deleteRecipe(recipe.id))} className="text-white bg-red-700 hover:bg-red-800 focus:outline-none focus:ring-4 focus:ring-red-300 font-medium rounded-full text-sm px-5 py-2.5 text-center me-2 mb-2">delete</button>
                            </div>
                        })
                    }
                </div>
            </div>
        </section>

    )
}

export default Dashboard
