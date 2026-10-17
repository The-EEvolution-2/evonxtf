import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface UiState {
  activeModalModule: string | null;
  authModalOpen: boolean;
  authModalTab: "login" | "signup";
  mobileMenuOpen: boolean;
  announcementVisible: boolean;
}

const initialState: UiState = {
  activeModalModule: null,
  authModalOpen: false,
  authModalTab: "login",
  mobileMenuOpen: false,
  announcementVisible: true,
};

export const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    setActiveModalModule: (state, action: PayloadAction<string | null>) => {
      state.activeModalModule = action.payload;
    },
    openAuthModal: (
      state,
      action: PayloadAction<"login" | "signup" | undefined>
    ) => {
      state.authModalOpen = true;
      if (action.payload) {
        state.authModalTab = action.payload;
      }
    },
    closeAuthModal: (state) => {
      state.authModalOpen = false;
    },
    setAuthModalTab: (state, action: PayloadAction<"login" | "signup">) => {
      state.authModalTab = action.payload;
    },
    toggleMobileMenu: (state) => {
      state.mobileMenuOpen = !state.mobileMenuOpen;
    },
    closeMobileMenu: (state) => {
      state.mobileMenuOpen = false;
    },
    setAnnouncementVisible: (state, action: PayloadAction<boolean>) => {
      state.announcementVisible = action.payload;
    },
  },
});

export const {
  setActiveModalModule,
  openAuthModal,
  closeAuthModal,
  setAuthModalTab,
  toggleMobileMenu,
  closeMobileMenu,
  setAnnouncementVisible,
} = uiSlice.actions;

export default uiSlice.reducer;
