import { createStore } from "redux";

type User = {
  id: number;
  userName: string;
  gender: string;
  dateBirth: string;
  address: string;
};

type State = User[];

const initialState: State = [
  { id: 1, userName: "Nguyễn Văn A", gender: "Nam", dateBirth: "20/11/2023", address: "Thanh Xuân, Hà Nội" },
  { id: 2, userName: "Nguyễn Thị B", gender: "Nữ", dateBirth: "20/11/2023", address: "Cầu Giấy, Hà Nội" },
];

function userReducer(state = initialState, action: { type: string; payload?: any }): State {
  switch (action.type) {
    default:
      return state;
  }
}

export const store = createStore(userReducer);

export type RootState = ReturnType<typeof store.getState>;
