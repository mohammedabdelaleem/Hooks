import { memo, useCallback, useState } from "react";

// like button component is wrapped in memo to prevent unnecessary re-renders
// memo will only re-render the component if the props change
// useCallback is used to memoize the handleLike function so that it doesn't change on every render
// This is important because if the handleLike function changes on every render, the LikeButton component will re-render even if the likes state hasn't changed
const LikeButton = memo(function LikeButton({
  onLike,
}: {
  onLike: () => void;
}) {
  console.log("LikeButton rendered");

  return <button onClick={onLike}>Like 👍</button>;
});

export default function Post() {
  const [likes, setLikes] = useState(0);
  const [notifications, setNotifications] = useState(0);

  const handleLike = useCallback(() => {
    setLikes((prev) => prev + 1);
  }, []);

  return (
    <>
      <h2>Likes: {likes}</h2>

      <LikeButton onLike={handleLike} />

      <h2>Notifications: {notifications}</h2>
      <button onClick={() => setNotifications((prev) => prev + 1)}>
        New Notification
      </button>
    </>
  );
}
