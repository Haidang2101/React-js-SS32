import { createStore } from "redux";

type State = {
  isDark: boolean;
};

const initialState: State = {
  isDark: false,
};

const TOGGLE_THEME = "TOGGLE_THEME";

function themeReducer(state = initialState, action: { type: string }): State {
  switch (action.type) {
    case TOGGLE_THEME:
      return { ...state, isDark: !state.isDark };
    default:
      return state;
  }
}

export const toggleTheme = () => ({
  type: TOGGLE_THEME,
});

export const store = createStore(themeReducer);

export type RootState = ReturnType<typeof store.getState>;
