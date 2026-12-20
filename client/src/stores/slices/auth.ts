import { createSlice } from "@reduxjs/toolkit"

interface AuthState {
    userInfo : {
        _id : string,
    } | null
}

const getUserInfo = () => {
  const userInfo = localStorage.getItem("userInfo");

  if (!userInfo || userInfo === "undefined") {
    return null;
  }

  try {
    return JSON.parse(userInfo);
  } catch (error) {
    localStorage.removeItem("userInfo");
    return null;
  }
};

const initialState:AuthState = {
    userInfo : getUserInfo()
}

const AuthSlice = createSlice({
    name : "auth",
    initialState,
    reducers : {
        setUserInfo : (state, action)=>{
            state.userInfo = action.payload;
            localStorage.setItem("userInfo", JSON.stringify(action.payload));
        },
        clearUserInfo : (state)=>{
            state.userInfo = null;
            localStorage.removeItem("userInfo");
        }
    }
});

export const {setUserInfo, clearUserInfo} = AuthSlice.actions;

export default AuthSlice.reducer;