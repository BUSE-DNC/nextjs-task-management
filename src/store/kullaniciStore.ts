import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface KullaniciState {
  selectedUserId: number | null;
}

const initialState: KullaniciState = {
  selectedUserId: null,
};

export const kullaniciSlice = createSlice({
  name: 'kullanici',
  initialState,
  reducers: {
    // Seçilen kullanıcı ID'sini Redux state'ine kaydeden reducer
    setSelectedUserId: (state, action: PayloadAction<number | null>) => {
      state.selectedUserId = action.payload;
    },
    // İhtiyaç halinde seçimi sıfırlamak için reducer
    clearSelectedUserId: (state) => {
      state.selectedUserId = null;
    },
  },
});

export const { setSelectedUserId, clearSelectedUserId } = kullaniciSlice.actions;

export default kullaniciSlice.reducer;