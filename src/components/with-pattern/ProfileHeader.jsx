import React from "react";

function ProfileHeader({
  user,
  isEditing,
  formData,
  onStartEdit,
  onInputChange,
  onCancelEdit,
  onSaveProfile,
}) {
  return (
    <div>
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
              onClick={onStartEdit}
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
              onChange={(e) => onInputChange("name", e.target.value)}
              placeholder="Name"
              className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            <input
              type="email"
              value={formData.email}
              onChange={(e) => onInputChange("email", e.target.value)}
              placeholder="Email"
              className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            <textarea
              value={formData.bio}
              onChange={(e) => onInputChange("bio", e.target.value)}
              placeholder="Bio"
              rows={3}
              className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            <div className="flex gap-3">
              <button
                onClick={onCancelEdit}
                className="px-4 py-2 border rounded hover:bg-gray-100"
              >
                Cancel
              </button>
              <button
                onClick={onSaveProfile}
                className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
              >
                Save
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default ProfileHeader;
