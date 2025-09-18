import { useDispatch, useSelector } from "react-redux";
import { addRandom } from "../redux/RandomNumber";
import type { RootState} from "../redux/RandomNumber";


export default function RandomNumber() {
  const numbers = useSelector((state: RootState) => state);
  const dispatch = useDispatch();

  const handleGenerate = () => {
    const randomNum = Math.floor(Math.random() * 100);
    dispatch(addRandom(randomNum));
  };

  return (
    <div style={{ margin: "20px" }}>
      <h3>[{numbers.join(", ")}]</h3>
      <button onClick={handleGenerate}>Generate Random Number</button>
    </div>
  );
}
