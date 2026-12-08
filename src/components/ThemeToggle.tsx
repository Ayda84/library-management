import { FiSun } from "react-icons/fi";
import { useTheme } from "../hooks/useTheme";
import { FaMoon } from "react-icons/fa";

export default function ThemeToggle() {
  const {theme, toggleTheme} = useTheme();

  return(
    <>
        <button className="text-xl cursor-pointer" onClick={toggleTheme}>{theme === "dark"?<FiSun /> : <FaMoon />}</button>
    </>
  )
}
