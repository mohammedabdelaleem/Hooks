import { useContext } from "react";
import ProfileContext  from "../Context/Profile/ProfileContext";

export default function Dashboard() {
const { username, role, defaultRole } = useContext(ProfileContext)!;

console.log("Render Dashboard")
  return (
    <main>
      <h1>Dashboard</h1>
      <p>Welcome, {username}</p>
      <p>Your role is: {role || defaultRole}</p>
    </main>
  );
}