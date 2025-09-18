import { useDispatch, useSelector } from "react-redux";
import { increment, decrement } from "../redux/Counter";
import type { RootState } from "../redux/Counter";

export default function Counter() {
  const counter = useSelector((state: RootState) => state);
  const dispatch = useDispatch();

  return (
    <div style={{ margin: "20px" }}>
      <h2>Counter: {counter}</h2>
      <button onClick={() => dispatch(increment())}>Tăng</button>
      <button onClick={() => dispatch(decrement())} style={{ marginLeft: "10px" }}>
        Giảm
      </button>
    </div>
  );
}
