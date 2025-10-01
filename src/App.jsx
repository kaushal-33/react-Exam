import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import RecipeForm from './pages/recipeForm'
import Dashboard from './pages/dashboard'


const App = () => {
    return (
        <BrowserRouter>
            <Routes>
                <Route path='/' element={<Dashboard />} />
                <Route path='add-recipe' element={<RecipeForm />} />
            </Routes>
        </BrowserRouter>
    )
}

export default App