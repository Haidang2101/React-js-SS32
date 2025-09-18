import { createStore } from "redux";

type User = {
  id: number;
  userName: string;
  gender: string;
  dateBirth: string;
  address: string;
};

const initialState: User = {
  id: 1,
  userName: "Nguyễn Hải Đăng",
  gender: "Nam",
  dateBirth: "21/01/2003",
  address: "Nocturne, Imperium of Man",
};

function userReducer(state = initialState, action: { type: string; payload?: Partial<User> }): User {
  switch (action.type) {
    default:
      return state;
  }
}

export const store = createStore(userReducer);

export type RootState = ReturnType<typeof store.getState>;
