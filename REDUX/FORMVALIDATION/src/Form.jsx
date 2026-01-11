import { useDispatch, useSelector } from "react-redux";
import { updateField } from "./FormSlice";

const Form = () => {
  const dispatch = useDispatch();

  const { name, email, password, errors } = useSelector(
    (state) => state.form
  );

  const handleChange = (e) => {
    dispatch(
      updateField({
        field: e.target.name,
        value: e.target.value,
      })
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (errors.name || errors.email || errors.password) {
      alert("Please fix errors");
      return;
    }

    alert("Form submitted successfully");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto mt-10 max-w-sm space-y-4"
    >
      <h2 className="text-xl font-bold">Student Registration</h2>

      {/* NAME */}
      <div>
        <input
          name="name"
          value={name}
          onChange={handleChange}
          placeholder="Name"
//           className={
//   errors.name
//     ? "w-full rounded border p-2 border-red-500"
//     : "w-full rounded border p-2 border-gray-300"
// }
          className={`w-full rounded border p-2 ${
            errors.name ? "border-red-500" : "border-gray-300"
          }`}
        />
        {errors.name && (
          <p className="text-sm text-red-500">{errors.name}</p>
        )}
      </div>

      {/* EMAIL */}
      <div>
        <input
          name="email"
          value={email}
          onChange={handleChange}
          placeholder="Email"
          className={`w-full rounded border p-2 ${
            errors.email ? "border-red-500" : "border-gray-300"
          }`}
        />
        {errors.email && (
          <p className="text-sm text-red-500">{errors.email}</p>
        )}
      </div>

      {/* PASSWORD */}
      <div>
        <input
          type="password"
          name="password"
          value={password}
          onChange={handleChange}
          placeholder="Password"
          className={`w-full rounded border p-2 ${
            errors.password ? "border-red-500" : "border-gray-300"
          }`}
        />
        {errors.password && (
          <p className="text-sm text-red-500">
            {errors.password}
          </p>
        )}
      </div>

      <button
        type="submit"
        className="w-full rounded bg-blue-600 py-2 text-white"
      >
        Submit
      </button>
    </form>
  );
};

export default Form;
