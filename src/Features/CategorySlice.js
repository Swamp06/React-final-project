import { createSlice, createAsyncThunk } from "@reduxjs/toolkit"
const API_URL = "http://localhost:8000/api/categories"

export const fetchCategories = createAsyncThunk("categories/allcategories",
    async (_ , {rejectWithValue}) =>{
        try {
            const response = await fetch(`${API_URL}/getcategories`)
            const data = await response.json()

            if (!response.ok) {
                throw new Error(data.message) || "Ошибка при получении данных"
            }

            return data 
        } catch (error) {
            return rejectWithValue(error.message)
        }
    }
)

export const addCategories = createAsyncThunk("categories/addcategory",
    async ({name, slug } , { getState, rejectWithValue }) => {
        try {
            const token = getState().auth.token
            const response = await fetch(`${API_URL}/createcategory`, {
                method: "POST",
                headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
                body: JSON.stringify({name, slug})
            })
            const data = await response.json()
            if (!response.ok) {
                throw new Error(data.message || "Ошибка при добавлении доктора")
            }
            return data
        } catch (error) {
            return rejectWithValue(error.message)
        }
    }
)



const categoriesSlice = createSlice({
    name:"categories",
    initialState:{
       categories: [],
       loading: false,
       error: null
    },
    reducers:{},
    extraReducers: (builder) =>{
        builder
            .addCase(addCategories.pending, (state) => {
                state.loading = true
                state.error = null
            })
            .addCase(addCategories.fulfilled, (state) => {
                state.loading = false
            })
            .addCase(addCategories.rejected, (state, action) => {
                state.loading = false
                state.error = action.payload
            })
            .addCase(fetchCategories.pending ,(state) =>{
                state.loading = true 
                state.error = null
            })
            .addCase(fetchCategories.fulfilled , (state , action) =>{
                state.loading = false
                state.categories = action.payload
            })
            .addCase(fetchCategories.rejected , (state , action)=>{
                state.loading = false
                state.error = action.payload
            })

    }
})

export default categoriesSlice