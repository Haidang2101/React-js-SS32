import { useDispatch, useSelector } from "react-redux";
import {toggleTheme } from "../redux/DarkMode";
import type { RootState} from "../redux/DarkMode";


export default function ThemeSwitcher() {
  const isDark = useSelector((state: RootState) => state.isDark);
  const dispatch = useDispatch();

  const handleChange = () => {
    dispatch(toggleTheme());
  };

  const styles = {
    backgroundColor: isDark ? "black" : "white",
    color: isDark ? "white" : "black",
    border: "1px solid gray",
    padding: "20px",
    width: "200px",
    textAlign: "center" as const,
  };

  return (
    <div style={styles}>
      <label>
        <input type="checkbox" checked={isDark} onChange={handleChange} />
        {isDark ? " Tối" : " Sáng"}
      </label>
    </div>
  );
}
