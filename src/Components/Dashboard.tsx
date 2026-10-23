import { useContext } from "react";
import {ProfileContext}  from "../Context/Profile/ProfileContext";

export default function Dashboard() {
const { state : {user , loading , error } } = useContext(ProfileContext)!;

if(error) return <p>Error fetching user data: {error}</p>;
if (loading || !user) return <p>Loading user data...</p>;

  // const { username, email } = user;
  const { username } = user;

console.log("Render Dashboard")
  return (
    <main>
      <h1>Dashboard</h1>
      <p>Welcome, {username}</p>
      {/* <p>Your email is: {email}</p> */}
    </main>
  );
}