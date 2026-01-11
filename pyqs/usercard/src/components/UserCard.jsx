import React from "react";
import PropTypes from "prop-types";

const UserCard = ({ name, age, location }) => {
  return (
    <div className="border p-4 rounded shadow mt-4">
      <h2 className="text-lg font-bold">{name}</h2>
      <p>Age: {age}</p>
      <p>Location: {location}</p>
    </div>
  );
};

UserCard.propTypes = {
  name: PropTypes.string.isRequired,
  age: PropTypes.number.isRequired,
  location: PropTypes.string.isRequired,
};

export default UserCard;
