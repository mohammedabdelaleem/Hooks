import { useEffect, useState } from "react";

type User = {
  id: number;
  name: string;
  username: string;
  email: string;
};

type Post = {
  userId: number;
  id: number;
  title: string;
  body: string;
};

export default function MyUseEffect() {
  const [user, setUser] = useState<User | null>(null);
  const [userId, setUserId] = useState<number>(1);
  const [loading, setLoading] = useState<boolean>(true);
  const [inputValue, setInputValue] = useState<string>("1");
  const [postId, setPostId] = useState<number>(1);
  const [post, setPost] = useState<Post | null>(null);


console.log("rerendering")

  useEffect(() => {
    setLoading(true);

    fetch(`https://jsonplaceholder.typicode.com/users/${userId}`)
      .then((response) => {
        if (!response.ok) {
          throw new Error("User not found");
        }

        return response.json();
      })
      .then((data: User) => setUser(data))
      .catch((error) => {
        console.error("Error fetching user:", error);
        setUser(null);
      })
      .finally(() => setLoading(false));
  }, [userId]);

  useEffect(() => {
    if (user?.email) {
      if (user?.email.includes("@rosamond.me")) {
        console.log("Valid email:", user.email);
      } else {
        console.log("Invalid email:", user.email);
      }
    }
  }, [user?.email]);

  // useEffect(() => {
  //   const interval = setInterval(() => {
  //     fetch(`https://jsonplaceholder.typicode.com/posts/${postId}`)
  //       .then((response) => {
  //         if (!response.ok) {
  //           throw new Error("Post not found");
  //         }
  //         return response.json();
  //       })
  //       .then((data: Post) => {
  //         setPost(data);
  //       })
  //       .catch((error) => {
  //         console.error("Error fetching post:", error);
  //         setPost(null);
  //       }).finally(()=> setLoading(false));
  //   }, 1000);

  //   return () => clearInterval(interval);
  // }, [postId]);

  if (loading) {
    return <p>Loading...</p>;
  }

  return (
    <>
      <section>
        <h1>MyUseEffect</h1>
        <h2>{user?.name}</h2>
        <p>{user?.username}</p>
        <p>{user?.email}</p>

        <form
          onSubmit={(event) => {
            event.preventDefault();
            const formData = new FormData(event.currentTarget);
            setUserId(Number(formData.get("id")));
          }}
        >
          <label htmlFor="id">ID:</label>
          <input
            type="number"
            id="id"
            name="id"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
          />
          <button type="submit">Submit</button>
        </form>
      </section>
      <section>
        <h2>Post</h2>
        <h3>{post?.title}</h3>
        <p>{post?.body}</p>
      </section>
    </>
  );
}
