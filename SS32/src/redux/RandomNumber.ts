import { createStore } from "redux";

type State = number[];

const initialState: State = [];

const ADD_RANDOM = "ADD_RANDOM";

function randomReducer(state = initialState, action: { type: string; payload?: number }): State {
  switch (action.type) {
    case ADD_RANDOM:
      return [...state, action.payload!];
    default:
      return state;
  }
}

export const addRandom = (num: number) => ({ type: ADD_RANDOM, payload: num });

export const store = createStore(randomReducer);

export type RootState = ReturnType<typeof store.getState>;
