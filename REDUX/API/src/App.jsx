// import React, { useEffect, useState } from "react";
// import axios from "axios";

// const App = () => {
//   const [postId, setPostId] = useState(1);
//   const [title, setTitle] = useState("");
//   const [body, setBody] = useState("");
//   const [posts, setPosts] = useState([]);

//   // ---------- FETCH POSTS (SHOW BELOW FORM) ----------
//   useEffect(() => {
//     axios
//       .get("https://jsonplaceholder.typicode.com/posts")
//       .then(res => setPosts(res.data.slice(0, 5)));
//   }, []);

//   // ---------- UPDATE (PUT) ----------
//   const handleUpdate = (e) => {
//   e.preventDefault();

//   axios
//     .put(`https://jsonplaceholder.typicode.com/posts/${postId}`, {
//       title,
//       body
//     })
//     .then(res => {
//       // update UI manually
//       setPosts(prevPosts =>
//         prevPosts.map(post =>
//           post.id === Number(postId)
//             ? { ...post, title, body }
//             : post
//         )
//       );

//       alert("Post Updated");
//       setTitle("");
//       setBody("");
//     });
// };

//   return (
//     <div className="min-h-screen bg-gray-100 flex justify-center items-center">
//       <div className="bg-white p-6 rounded-lg shadow-md w-[420px] space-y-4">

//         <h2 className="text-xl font-bold text-center">
//           Update Post
//         </h2>

//         {/* POST ID */}
//         <input
//           type="number"
//           value={postId}
//           onChange={e => setPostId(e.target.value)}
//           className="w-full border p-2 rounded"
//           placeholder="Enter Post ID to update"
//         />

//         {/* FORM (EMPTY INPUTS) */}
//         <form onSubmit={handleUpdate} className="space-y-3">
//           <input
//             type="text"
//             value={title}
//             onChange={e => setTitle(e.target.value)}
//             placeholder="Enter new title"
//             className="w-full border p-2 rounded"
//           />

//           <textarea
//             value={body}
//             onChange={e => setBody(e.target.value)}
//             placeholder="Enter new body"
//             className="w-full border p-2 rounded"
//           />

//           <button
//             type="submit"
//             className="w-full bg-blue-600 text-white p-2 rounded"
//           >
//             Update
//           </button>
//         </form>

//         {/* DISPLAY FETCHED DATA BELOW */}
//         <div className="pt-4 space-y-2">
//           <h3 className="font-semibold">Fetched Posts</h3>

//           {posts.map(post => (
//             <div
//               key={post.id}
//               className="border p-2 rounded text-sm"
//             >
//               <p><b>ID:</b> {post.id}</p>
//               <p><b>Title:</b> {post.title}</p>
//               <p className="text-gray-600">{post.body}</p>
//             </div>
//           ))}
//         </div>

//       </div>
//     </div>
//   );
// };

// export default App;


import React, { useEffect, useState } from "react";
import axios from "axios";

const App = () => {
  // ================== STATES ==================

  // form inputs (ONLY user input)
  const [postId, setPostId] = useState(1);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  // fetched posts (display only)
  const [posts, setPosts] = useState([]);

  // ================== READ (GET) ==================
  // fetch posts once and show below form
  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/posts")
      .then(res => setPosts(res.data.slice(0, 5))); // first 5 posts only
  }, []);

  // ================== CREATE (POST) ==================
  const handleCreate = () => {
    axios
      .post("https://jsonplaceholder.typicode.com/posts", {
        title,
        body,
        userId: 1
      })
      .then(res => {
        // add new post to UI manually
        setPosts(prev => [res.data, ...prev]);
        setTitle("");
        setBody("");
        alert("Post Created");
      });
  };

  // ================== UPDATE (PUT) ==================
  const handleUpdate = (e) => {
    e.preventDefault();

    axios
      .put(`https://jsonplaceholder.typicode.com/posts/${postId}`, {
        title,
        body
      })
      .then(() => {
        // update UI manually (JSONPlaceholder does not persist)
        setPosts(prev =>
          prev.map(post =>
            post.id === Number(postId)
              ? { ...post, title, body }
              : post
          )
        );

        setTitle("");
        setBody("");
        alert("Post Updated");
      });
  };

  // ================== DELETE ==================
  const handleDelete = (id) => {
    axios
      .delete(`https://jsonplaceholder.typicode.com/posts/${id}`)
      .then(() => {
        // remove from UI
        setPosts(prev => prev.filter(post => post.id !== id));
      });
  };

  // ================== UI ==================
  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center">
      <div className="bg-white p-6 rounded-lg shadow-md w-[420px] space-y-4">

        <h2 className="text-xl font-bold text-center">
          CRUD with Axios
        </h2>

        {/* POST ID */}
        <input
          type="number"
          value={postId}
          onChange={e => setPostId(e.target.value)}
          placeholder="Post ID for Update"
          className="w-full border p-2 rounded"
        />

        {/* FORM */}
        <form onSubmit={handleUpdate} className="space-y-3">
          <input
            type="text"
            value={title}
            onChange={e => setTitle(e.target.value)}
            placeholder="Enter title"
            className="w-full border p-2 rounded"
          />

          <textarea
            value={body}
            onChange={e => setBody(e.target.value)}
            placeholder="Enter body"
            className="w-full border p-2 rounded"
          />

          <div className="flex gap-2">
            <button
              type="button"
              onClick={handleCreate}
              className="flex-1 bg-green-600 text-white p-2 rounded"
            >
              Create
            </button>

            <button
              type="submit"
              className="flex-1 bg-blue-600 text-white p-2 rounded"
            >
              Update
            </button>
          </div>
        </form>

        {/* DISPLAY POSTS */}
        <div className="pt-4 space-y-2">
          <h3 className="font-semibold">Fetched Posts</h3>

          {posts.map(post => (
            <div
              key={post.id}
              className="border p-2 rounded text-sm flex justify-between"
            >
              <div>
                <p><b>ID:</b> {post.id}</p>
                <p><b>Title:</b> {post.title}</p>
                <p className="text-gray-600">{post.body}</p>
              </div>

              <button
                onClick={() => handleDelete(post.id)}
                className="text-red-600 text-sm"
              >
                Delete
              </button>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default App;
