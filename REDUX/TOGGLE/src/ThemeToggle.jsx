import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { toggleTheme } from "./ThemeSlice";

const ThemeToggle = () => {
  const isDark = useSelector((state) => state.Theme.isDark);
  const dispatch = useDispatch();

  return (
    <div
  className={
    isDark
      ? "min-h-screen bg-black text-white p-6"
      : "min-h-screen bg-white text-black p-6"
  }
>
  <h1 className="text-xl font-bold">
    {isDark ? "Dark Mode" : "Light Mode"}
  </h1>

  <button
    onClick={() => dispatch(toggleTheme())}
    className="mt-4 rounded bg-blue-600 px-4 py-2 text-white"
  >
    Toggle Theme
  </button>
</div>

  );
};

export default ThemeToggle;
