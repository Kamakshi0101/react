import { BrowserRouter, Routes, Route } from "react-router-dom";
import Quiz from "./Quiz";
import Result from "./Result";
import Review from "./Review";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/quiz" element={<Quiz />} />
        <Route path="/result" element={<Result />} />
        <Route path="/review" element={<Review />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
