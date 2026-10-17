import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface ContactState {
  isSubmitting: boolean;
  isSuccess: boolean;
  error: string | null;
  lastSubscribedEmail: string | null;
}

const initialState: ContactState = {
  isSubmitting: false,
  isSuccess: false,
  error: null,
  lastSubscribedEmail: null,
};

export const contactSlice = createSlice({
  name: "contact",
  initialState,
  reducers: {
    startSubmit: (state) => {
      state.isSubmitting = true;
      state.error = null;
      state.isSuccess = false;
    },
    submitSuccess: (state, action: PayloadAction<string>) => {
      state.isSubmitting = false;
      state.isSuccess = true;
      state.lastSubscribedEmail = action.payload;
      state.error = null;
    },
    submitFailure: (state, action: PayloadAction<string>) => {
      state.isSubmitting = false;
      state.error = action.payload;
      state.isSuccess = false;
    },
    resetContactStatus: (state) => {
      state.isSubmitting = false;
      state.isSuccess = false;
      state.error = null;
    },
  },
});

export const { startSubmit, submitSuccess, submitFailure, resetContactStatus } =
  contactSlice.actions;

export default contactSlice.reducer;
