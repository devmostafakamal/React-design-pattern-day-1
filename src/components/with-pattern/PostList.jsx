import React from "react";

function PostList({ posts }) {
  return (
    <div className="mt-10">
      <h2 className="text-xl font-semibold mb-4">
        Recent Posts ({posts.length})
      </h2>

      {posts.length === 0 ? (
        <p className="text-gray-500">No posts yet.</p>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {posts.map((post) => (
            <div
              key={post.id || post._id}
              className="bg-white shadow rounded-lg p-4 hover:shadow-lg transition"
            >
              <h3 className="font-semibold text-lg mb-2">{post.title}</h3>
              <p className="text-gray-600 text-sm">
                {post.content.substring(0, 150)}...
              </p>
              <span className="block mt-3 text-xs text-gray-400">
                {new Date(post.createdAt).toLocaleDateString()}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default PostList;
