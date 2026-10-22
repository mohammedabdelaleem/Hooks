import React, { useContext } from 'react'
import ProfileContext  from "../Context/Profile/ProfileContext";

export default function EditUser() {

const { username, setUsername, role, setRole } = useContext(ProfileContext)!;

console.log("Render Edit User")
  return (
    <>
    <div>EditUser</div>
      <h3>Username: {username}</h3>
      <p>Role: {role}</p>
    <div>
          <label>Username</label>
          <input
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>

        <div>
          <label>Role</label>
          <input
            value={role}
            onChange={(e) => setRole(e.target.value)}
          />
        </div>
        </>
  )
}
