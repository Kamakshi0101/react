import React, { useState } from "react";

const App = () => {
  const [isDark, setIsDark] = useState(false);

  const toggleTheme = () => {
    setIsDark(!isDark);
  };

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
        onClick={toggleTheme}
        className="mt-4 rounded bg-blue-600 px-4 py-2 text-white"
      >
        Toggle Theme
      </button>
    </div>
  );
};

export default App;
