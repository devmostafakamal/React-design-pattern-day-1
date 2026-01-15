import React, { useState } from "react";
import LoadingSpinner from "./common/LoadingSpinner";
import ErrorMessage from "./common/ErrorMessage";
import ProfileHeader from "./ProfileHeader";
import PostList from "./PostList";

function UserProfilePresenter({
  user,
  posts,
  loading,
  error,
  onRetry,
  onUpdateUser,
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({});
  if (loading) {
    return <LoadingSpinner message="Loading user profile" />;
  }

  if (error) {
    return (
      <ErrorMessage
        title="Opps, Something went wrong"
        message={error}
        onRetry={onRetry}
      />
    );
  }

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };
  const handleCancelEdit = () => {
    setFormData(user);
    setIsEditing(false);
  };
  const handleSaveProfile = async () => {
    const result = await onUpdateUser(formData);
    if (result.success) {
      setIsEditing(false);
    }
  };

  return (
    <div>
      <ProfileHeader
        user={user}
        isEditing={isEditing}
        formData={formData}
        onStartEdit={() => setIsEditing(true)}
        onSaveProfile={handleSaveProfile}
        onInputChange={handleInputChange}
        onCancelEdit={handleCancelEdit}
      />
      <PostList posts={posts} />
    </div>
  );
}

export default UserProfilePresenter;
