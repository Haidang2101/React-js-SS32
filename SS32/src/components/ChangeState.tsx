import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../redux/ChangeState";
import { changeCompany } from "../redux/ChangeState";


export default function ChangeState() {
  const company = useSelector((state: RootState) => state.company);
  const dispatch = useDispatch();

  const handleChange = () => {
    dispatch(changeCompany("RikkeiSoft"));
  };

  return (
    <div style={{ margin: "20px", border: "1px solid black", padding: "10px", width: "200px" }}>
      <h3>{company}</h3>
      <button onClick={handleChange}>Change state</button>
    </div>
  );
}
