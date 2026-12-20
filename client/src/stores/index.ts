import {configureStore} from '@reduxjs/toolkit'
import authReducer from './slices/auth'
import { apiSlice } from './slices/api';
import cartReducer, { type CartState } from './slices/cart'
import {persistReducer, persistStore} from 'redux-persist'

const storage = {
  getItem: (key: string): Promise<string | null> => {
    return Promise.resolve(localStorage.getItem(key));
  },

  setItem: (key: string, value: string): Promise<void> => {
    localStorage.setItem(key, value);
    return Promise.resolve();
  },

  removeItem: (key: string): Promise<void> => {
    localStorage.removeItem(key);
    return Promise.resolve();
  },
};

const cartConfig = {
    key : 'cart',
    storage,
}

export const store = configureStore({
    reducer : {
        auth : authReducer,
        cart : persistReducer<CartState>(cartConfig, cartReducer),
        [apiSlice.reducerPath] : apiSlice.reducer,

    },
    middleware : (getDefaultMiddleware)=> getDefaultMiddleware().concat(apiSlice.middleware),
    devTools : true
});

export const persistor = persistStore(store)

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch;