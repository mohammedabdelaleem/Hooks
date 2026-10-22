import Profile from "./Profile";

export default function Navbar() {
  
console.log("Render Navbar")
  return (
    <nav>
      <h2>My App</h2>
      <Profile />
    </nav>
  );
}