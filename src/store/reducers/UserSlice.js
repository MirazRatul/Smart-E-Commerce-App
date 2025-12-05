import { createSlice } from '@reduxjs/toolkit'
import AsyncStorage from '@react-native-async-storage/async-storage';

const initialState = {
    userData: null,
    isLoading: true,
}

const UserSlice = createSlice({
  name: "userData",
  initialState,
  reducers: {
    setUserData: (state, action) => {
       state.userData = action.payload
       AsyncStorage.setItem("UserData", JSON.stringify(action.payload))
       state.isLoading = false
    },
    setLoading: (state, action) => {
      state.isLoading = action.payload
    }
  }
});

export const {setUserData, setLoading} = UserSlice.actions

export default UserSlice.reducer