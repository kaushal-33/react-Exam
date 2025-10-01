import React, { useState } from 'react'
import { useDispatch } from 'react-redux';
import { addRecipe } from '../features/recipeSlice';
import { useNavigate } from 'react-router-dom';

const RecipeForm = () => {
    const [input, setInput] = useState(
        { recipeName: "", ingredients: "" }
    );
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const handleSubmit = (e) => {
        e.preventDefault();
        dispatch(addRecipe(input));
        navigate("/");
    }
    return (
        <form onSubmit={handleSubmit}>
            <div className='flex items-center h-screen'>
                <div className='max-w-lg w-full mx-auto'>
                    <h1 className='text-3xl mb-10 capitalize'>add recipe</h1>
                    <div>
                        <input required type="text" className='block w-full p-4 ps-10 text-sm text-gray-900 border border-gray-300 rounded-lg bg-gray-50 focus:ring-blue-500 focus:border-blue-500' id='recipeName' value={input.recipeName} placeholder='Recipe Title' onChange={(e) => { setInput({ ...input, [e.target.id]: e.target.value }) }} />
                        <br /><br />
                        <input required className='block w-full p-4 ps-10 text-sm text-gray-900 border border-gray-300 rounded-lg bg-gray-50 focus:ring-blue-500 focus:border-blue-500' type="text" id='ingredients' value={input.ingredients} placeholder='Ingredients ' onChange={(e) => { setInput({ ...input, [e.target.id]: e.target.value }) }} />
                        <div className='mt-10'>
                            <button className='text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 dark:bg-blue-600 dark:hover:bg-blue-700 focus:outline-none'>submit</button>
                        </div>
                    </div>
                </div>
            </div>
        </form>
    )
}

export default RecipeForm