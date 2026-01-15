import { useState, useEffect } from "react";
import axios from "axios";

const UserProfile = ({ userId }) => {
  const [user, setUser] = useState(null);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({});

  useEffect(() => {
    if (!userId) return;
    fetchUserData();
    fetchUserPosts();
  }, [userId]);

  const fetchUserData = async () => {
    try {
      setLoading(true);
      const res = await axios.get(
        `${import.meta.env.VITE_API_BASE_URL}/api/users/${userId}`
      );
      setUser(res.data);
      setFormData({
        name: res.data.name,
        email: res.data.email,
        bio: res.data.bio,
      });
    } catch {
      setError("Failed to fetch user data");
    } finally {
      setLoading(false);
    }
  };

  const fetchUserPosts = async () => {
    try {
      const res = await axios.get(
        `${import.meta.env.VITE_API_BASE_URL}/api/users/${userId}/posts`
      );
      setPosts(res.data);
    } catch {
      console.error("Failed to fetch posts");
    }
  };

  const handleSaveProfile = async () => {
    try {
      const res = await axios.put(
        `${import.meta.env.VITE_API_BASE_URL}/api/users/${userId}`,
        formData
      );
      setUser(res.data);
      setIsEditing(false);
    } catch {
      setError("Failed to update profile");
    }
  };

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  /* ================= LOADING ================= */
  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh]">
        <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
        <p className="mt-4 text-gray-600">Loading user profile...</p>
      </div>
    );
  }

  /* ================= ERROR ================= */
  if (error) {
    return (
      <div className="max-w-md mx-auto mt-20 p-6 bg-red-50 border border-red-200 rounded-lg text-center">
        <h3 className="text-lg font-semibold text-red-600">
          Oops! Something went wrong
        </h3>
        <p className="mt-2 text-red-500">{error}</p>
        <button
          onClick={fetchUserData}
          className="mt-4 px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      {/* ================= PROFILE CARD ================= */}
      <div className=" shadow-md rounded-xl p-6 flex flex-col md:flex-row gap-6">
        <img
          src={user.avatar || "/default-avatar.png"}
          alt={user.name}
          className="w-32 h-32 rounded-full object-cover border"
        />

        {!isEditing ? (
          <div className="flex-1">
            <h1 className="text-2xl font-bold text-gray-900 ">{user.name}</h1>
            <p className="text-gray-500">{user.email}</p>
            <p className="mt-3 text-gray-700">{user.bio}</p>

            <button
              onClick={() => setIsEditing(true)}
              className="mt-4 px-5 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            >
              Edit Profile
            </button>
          </div>
        ) : (
          <div className="flex-1 space-y-3">
            <input
              type="text"
              value={formData.name}
              onChange={(e) => handleInputChange("name", e.target.value)}
              placeholder="Name"
              className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            <input
              type="email"
              value={formData.email}
              onChange={(e) => handleInputChange("email", e.target.value)}
              placeholder="Email"
              className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            <textarea
              value={formData.bio}
              onChange={(e) => handleInputChange("bio", e.target.value)}
              placeholder="Bio"
              rows={3}
              className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            <div className="flex gap-3">
              <button
                onClick={() => setIsEditing(false)}
                className="px-4 py-2 border rounded hover:bg-gray-100"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveProfile}
                className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
              >
                Save
              </button>
            </div>
          </div>
        )}
      </div>

      {/* ================= POSTS ================= */}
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
    </div>
  );
};

export default UserProfile;
