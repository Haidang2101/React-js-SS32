import { createStore } from "redux";

type State = number;

const initialState: State = 0;

const INCREMENT = "INCREMENT";
const DECREMENT = "DECREMENT";

function counterReducer(state = initialState, action: { type: string }): State {
  switch (action.type) {
    case INCREMENT:
      return state + 1;
    case DECREMENT:
      return state - 1;
    default:
      return state;
  }
}

export const increment = () => ({ type: INCREMENT });
export const decrement = () => ({ type: DECREMENT });

export const store = createStore(counterReducer);

export type RootState = ReturnType<typeof store.getState>;
