// import React, { useState } from "react";
// import { useSelector, useDispatch } from "react-redux";
// import {
//   increment,
//   decrement,
//   incrementByAmount,
// } from "../features/counterSlice";

// const App = () => {
//   const count = useSelector((state) => state.counter.value);
//   const dispatch = useDispatch();
//   const [amount, setAmount] = useState(0);

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gray-100">
//       <div className="bg-white p-6 rounded-lg shadow-md w-80 text-center">

//         <h2 className="text-2xl font-bold mb-4">
//           Redux Counter
//         </h2>

//         <p className="text-xl mb-4">
//           Count: <span className="font-semibold">{count}</span>
//         </p>

//         <div className="flex justify-between mb-4">
//           <button
//             className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
//             onClick={() => dispatch(increment())}
//           >
//             +
//           </button>

//           <button
//             className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
//             onClick={() => dispatch(decrement())}
//           >
//             -
//           </button>
//         </div>

//         <input
//           type="number"
//           className="border w-full p-2 mb-3 rounded"
//           value={amount}
//           onChange={(e) => setAmount(Number(e.target.value))}
//           placeholder="Enter amount"
//         />

//         <button
//           className="bg-blue-500 text-white w-full py-2 rounded hover:bg-blue-600"
//           onClick={() => dispatch(incrementByAmount(amount))}
//         >
//           Increment By Amount
//         </button>

//       </div>
//     </div>
//   );
// };

// export default App;

import { useDispatch, useSelector } from "react-redux";
import { increment, decrement, setAmount } from "../features/counterSlice";

const App = () => {
  const count = useSelector((state) => state.counter.value);
  const amount = useSelector((state) => state.counter.amount);
  const dispatch = useDispatch();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-6 rounded shadow-md text-center w-80">

        <h2 className="text-2xl font-bold mb-4">Smart Counter</h2>

        <p className="text-xl mb-4">Count: {count}</p>

        <input
          type="number"
          value={amount}
          onChange={(e) => dispatch(setAmount(Number(e.target.value)))}
          className="border p-2 w-full mb-4 rounded"
          placeholder="Enter amount"
        />

        <div className="flex justify-between">
          <button
            className="bg-green-500 text-white px-4 py-2 rounded"
            onClick={() => dispatch(increment())}
          >
            +
          </button>

          <button
            className="bg-red-500 text-white px-4 py-2 rounded"
            onClick={() => dispatch(decrement())}
          >
            -
          </button>
        </div>

      </div>
    </div>
  );
};

export default App;

