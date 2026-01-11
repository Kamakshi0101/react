import React, { useEffect, useState } from "react";

const App = () => {
  // ================== STATES ==================

  // form inputs (user typed only)
  const [postId, setPostId] = useState(1);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  // fetched posts for display
  const [posts, setPosts] = useState([]);

  // ================== READ (GET) ==================
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then(res => res.json())          // convert response to JS object
      .then(data => setPosts(data.slice(0, 5))); // first 5 posts
  }, []);

  // ================== CREATE (POST) ==================
  const handleCreate = () => {
    fetch("https://jsonplaceholder.typicode.com/posts", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        title,
        body,
        userId: 1
      })
    })
      .then(res => res.json())
      .then(data => {
        // add new post to UI manually
        setPosts(prev => [data, ...prev]);
        setTitle("");
        setBody("");
        alert("Post Created");
      });
  };

  // ================== UPDATE (PUT) ==================
  const handleUpdate = (e) => {
    e.preventDefault();

    fetch(`https://jsonplaceholder.typicode.com/posts/${postId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        title,
        body
      })
    })
      .then(res => res.json())
      .then(() => {
        // update UI manually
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
    fetch(`https://jsonplaceholder.typicode.com/posts/${id}`, {
      method: "DELETE"
    })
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
          CRUD with Fetch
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
