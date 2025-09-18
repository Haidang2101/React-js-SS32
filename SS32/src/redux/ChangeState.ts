import { createStore } from "redux";

type State = {
  company: string;
};

const initialState: State = {
  company: "Rikkei Academy",
};

const CHANGE_COMPANY = "CHANGE_COMPANY";

function companyReducer(state = initialState, action: { type: string; payload?: string }): State {
  switch (action.type) {
    case CHANGE_COMPANY:
      return { ...state, company: action.payload! };
    default:
      return state;
  }
}

export const changeCompany = (newName: string) => ({
  type: CHANGE_COMPANY,
  payload: newName,
});

export const store = createStore(companyReducer);

export type RootState = ReturnType<typeof store.getState>;
