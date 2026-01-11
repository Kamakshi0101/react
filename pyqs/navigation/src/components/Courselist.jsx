// import React from "react";
// import { Link } from "react-router-dom";

// const Courselist = () => {
//   const courses = [
//     { id: 1, name: "React" },
//     { id: 2, name: "NodeJS" },
//   ];

//   return (
//     <div>
//       <h2>Courses</h2>

//       {courses.map(course => (
//         <div key={course.id}>
//           <h3>{course.name}</h3>
//           <Link to={`/courses/${course.id}`}>View Details</Link>
//         </div>
//       ))}
//     </div>
//   );
// };

// export default Courselist;
import { useNavigate } from "react-router-dom";

const CourseList = () => {
  const navigate = useNavigate();

  const isLoggedIn = false; // example validation

  const handleViewDetails = (id) => {
    if (isLoggedIn) {
      navigate(`/courses/${id}`);
    } else {
      alert("Please login first");
    }
  };

  return (
    <div>
      <h2>Courses</h2>

      <div>
        <h3>React</h3>
        <button onClick={() => handleViewDetails(1)}>
          View Details
        </button>
      </div>

      <div>
        <h3>Node.js</h3>
        <button onClick={() => handleViewDetails(2)}>
          View Details
        </button>
      </div>
    </div>
  );
};

export default CourseList;
