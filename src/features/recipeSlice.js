import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { addDoc, collection, deleteDoc, doc, getDocs } from "firebase/firestore";
import { db } from "../firbase/firebase";

export const addRecipe = createAsyncThunk("recipe/addRecipe", async (input) => {
    try {
        const res = await addDoc(collection(db, "recipeList"), input);
        return {
            id: res, ...input
        };
    } catch (error) {
        console.log(error)
    }
})

export const fetchRecipe = createAsyncThunk("recipe/fetchRecipe", async () => {
    try {
        const { docs } = await getDocs(collection(db, "recipeList"));
        const res = docs.map((doc) => {
            return { id: doc.id, ...doc.data() }
        })
        return res;
    } catch (error) {
        console.log(error)
    }
})

export const deleteRecipe = createAsyncThunk("recipe/deleteRecipe", async (id) => {
    try {
        return await deleteDoc(doc(db, "recipeList", id));
    } catch (error) {
        console.log(error)
    }
})

export const recipeSlice = createSlice({
    name: "recipe",
    initialState: {
        recipeList: [],
        isLoading: false,
    },
    reducers: {
    },
    extraReducers: (builder) => {
        builder.addCase(addRecipe.fulfilled, (state, action) => {
            state.recipeList.push(action.payload);
        })
        builder.addCase(fetchRecipe.pending, (state) => {
            state.isLoading = true;
        })
        builder.addCase(fetchRecipe.fulfilled, (state, action) => {
            state.isLoading = false;
            state.recipeList = action.payload;
        })
        builder.addCase(deleteRecipe.fulfilled, (state, action) => {
            state.recipeList.pop(action.payload);
        })
    }
})

export default recipeSlice.reducer;