import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  productIds: (() => {
    const data = localStorage.getItem('Card');
    try {
      return data ? JSON.parse(data) : [];
    } catch (e) {
      console.error("Error parsing Card from localStorage", e);
      return [];
    }
  })(),
};

const AddtocardSlice = createSlice({
  name: 'addCard',
  initialState,
  reducers: {
    addProductToCard: (state, action) => {
      if (!state.productIds.includes(action.payload)) {
        state.productIds.push(action.payload);
        localStorage.setItem('Card', JSON.stringify(state.productIds));
      }
    },
    removeProductFromCard: (state, action) => {
      state.productIds = state.productIds.filter(id => id !== action.payload);
      localStorage.setItem('Card', JSON.stringify(state.productIds));
    },
    clearCard: (state) => {
      state.productIds = [];
      localStorage.removeItem('Card');
    },
  },
});

export const { addProductToCard, removeProductFromCard, clearCard } = AddtocardSlice.actions;
export default AddtocardSlice.reducer;
