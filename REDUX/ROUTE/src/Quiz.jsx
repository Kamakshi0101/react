import { useNavigate } from "react-router-dom";

const Quiz = () => {
  const navigate = useNavigate();

  const submitQuiz = () => {
    // after quiz submission
    navigate("/result");
  };

  return (
    <div>
      <h2>Quiz Page</h2>
      <button onClick={submitQuiz}>Submit Quiz</button>
    </div>
  );
};

export default Quiz;
