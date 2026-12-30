import { createSlice, createAsyncThunk } from "@reduxjs/toolkit"
const API_URL = "http://localhost:8000/api/doctors"

export const fetchDoctors = createAsyncThunk("doctors/alldoctors",
    async (_ , {rejectWithValue}) =>{
        try {
            const response = await fetch(`${API_URL}/getdoctors`)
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

export const addDoctors = createAsyncThunk("doctors/adddoctor",
    async ({name, clinic ,experience ,price ,categoryId, images ,description , userId } , { getState, rejectWithValue }) => {
        try {
            const token = getState().auth.token
            const response = await fetch(`${API_URL}/postdoctor`, {
                method: "POST",
                headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
                body: JSON.stringify({name, clinic ,experience ,price ,categoryId, images ,description , userId})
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

export const deleteDoctors = createAsyncThunk("doctors/delete" ,
    async(id , { getState , rejectWithValue })=>{
        try {
            const token = getState().auth.token
            if (!token) {
                return rejectWithValue("Нет токена")
            }
            const response = await fetch(`${API_URL}/deletedoctor/${id}`,{
                method: "DELETE",
                headers: {Authorization: `Bearer ${token}`}
            })
            const data = await response.json()
            if (!response.ok) {
                throw new Error(data.message) || "Ошибка при удалении доктора"
            }
            return id
        } catch (error) {
            return rejectWithValue(error.message)
        }
    }
)

const doctorsSlice = createSlice({
    name:"doctors",
    initialState:{
       doctors: [],
       loading: false,
       error: null
    },
    reducers:{},
    extraReducers: (builder) =>{
        builder
            .addCase(addDoctors.pending, (state) => {
                state.loading = true
                state.error = null
            })
            .addCase(addDoctors.fulfilled, (state) => {
                state.loading = false
            })
            .addCase(addDoctors.rejected, (state, action) => {
                state.loading = false
                state.error = action.payload
            })
            .addCase(fetchDoctors.pending ,(state) =>{
                state.loading = true 
                state.error = null
            })
            .addCase(fetchDoctors.fulfilled , (state , action) =>{
                state.loading = false
                state.doctors = action.payload
            })
            .addCase(fetchDoctors.rejected , (state , action)=>{
                state.loading = false
                state.error = action.payload
            })
            .addCase(deleteDoctors.fulfilled , (state , action)=>{
                state.doctors = state.doctors.filter(doctor => doctor._id != action.payload )
            })

    }
})

export default doctorsSlice