import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    productIds: (() => {
        const data = localStorage.getItem('wishlist');
        try {
            return data ? JSON.parse(data) : [];
        } catch (e) {
            console.error("Error parsing wishlist from localStorage", e);
            return [];
        }
    })(),
};

const wishlistSlice = createSlice({
    name: 'wishlist',
    initialState,
    reducers: {
        addProductToWishlist: (state, action) => {
            if (!state.productIds.includes(action.payload)) {
                state.productIds.push(action.payload);
                localStorage.setItem('wishlist', JSON.stringify(state.productIds));
            }
        },
        removeProductFromWishlist: (state, action) => {
            state.productIds = state.productIds.filter(id => id !== action.payload);
            const user = localStorage.getItem('user');
            if (user) {
                localStorage.setItem('wishlist', JSON.stringify(state.productIds));
            }
        },
        clearWishlist: (state) => {
            state.productIds = [];
            const user = localStorage.getItem('user');
            if (user) {
                localStorage.removeItem('wishlist');
            }
        },
    },
});

export const { addProductToWishlist, removeProductFromWishlist, clearWishlist } = wishlistSlice.actions;
export default wishlistSlice.reducer;
