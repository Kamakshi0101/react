// import React, { useState } from "react";

// const UpdatePost = () => {
//   const [postId, setPostId] = useState("");
//   const [title, setTitle] = useState("");
//   const [fetchedTitle, setFetchedTitle] = useState("");
//   const [updatedTitle, setUpdatedTitle] = useState("");

//   // FETCH POST
//   const fetchPost = () => {
//     fetch(`https://jsonplaceholder.typicode.com/posts/${postId}`)
//       .then(res => res.json())
//       .then(data => {
//         setTitle(data.title);          // for input
//         setFetchedTitle(data.title);   // for display
//       });
//   };

//   // UPDATE POST
//   const updatePost = () => {
//     fetch(`https://jsonplaceholder.typicode.com/posts/${postId}`, {
//       method: "PUT",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ title }),
//     })
//       .then(res => res.json())
//       .then(data => {
//         setUpdatedTitle(data.title);   // confirm update
//         alert("Post Updated Successfully");
//       });
//   };

//   return (
//     <div>
//       <h3>Fetch & Update Post</h3>

//       <input
//         placeholder="Enter Post ID"
//         onChange={e => setPostId(e.target.value)}
//       />
//       <button onClick={fetchPost}>Fetch</button>

//       <p><b>Fetched Title:</b> {fetchedTitle}</p>

//       <input
//         value={title}
//         onChange={e => setTitle(e.target.value)}
//       />
//       <button onClick={updatePost}>Update</button>

//       <p><b>Updated Title:</b> {updatedTitle}</p>
//     </div>
//   );
// };

// export default UpdatePost;

import { useState } from "react";

const API = "https://jsonplaceholder.typicode.com/posts";

export default function App() {
  const [postId, setPostId] = useState("");
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [response, setResponse] = useState(null);

  // GET
  const fetchPost = async () => {
    const res = await fetch(`${API}/${postId}`);
    const data = await res.json();
    setTitle(data.title);
    setBody(data.body);
    setResponse(data);
  };

  // POST
  const createPost = async () => {
    const res = await fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, body }),
    });
    const data = await res.json();
    setResponse(data);
  };

  // PUT
  const updatePost = async () => {
    const res = await fetch(`${API}/${postId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, body }),
    });
    const data = await res.json();
    setResponse(data);
  };

  // DELETE
  const deletePost = async () => {
    await fetch(`${API}/${postId}`, { method: "DELETE" });
    setResponse({ message: "Post Deleted" });
    setTitle("");
    setBody("");
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center p-10">
      <div className="bg-white p-6 rounded shadow w-96">

        <h2 className="text-xl font-bold mb-4">Post CRUD App</h2>

        <input
          className="border p-2 w-full mb-2"
          placeholder="Post ID"
          
          onChange={(e) => setPostId(e.target.value)}
        />

        <input
          className="border p-2 w-full mb-2"
          placeholder="Title"
          
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          className="border p-2 w-full mb-2"
          placeholder="Body"
          
          onChange={(e) => setBody(e.target.value)}
        />

        <div className="grid grid-cols-2 gap-2">
          <button onClick={fetchPost} className="bg-blue-500 text-white p-2">GET</button>
          <button onClick={createPost} className="bg-green-500 text-white p-2">POST</button>
          <button onClick={updatePost} className="bg-yellow-500 text-white p-2">PUT</button>
          <button onClick={deletePost} className="bg-red-500 text-white p-2">DELETE</button>
        </div>

        {response && (
          <pre className="bg-gray-200 p-2 mt-4 text-sm overflow-auto">
            {JSON.stringify(response, null, 2)}
          </pre>
        )}

      </div>
    </div>
  );
}
