import { useContext } from "react";
import {ProfileContext}   from "../Context/Profile/ProfileContext";

export default function EditUser() {

const { state : {user , loading , error} , dispatch } = useContext(ProfileContext)!;

if(error) return <p>Error fetching user data: {error}</p>;
if(loading || !user) return <p>Loading user data...</p>;

const {username , email} = user;

/* 
const context = useContext(ProfileContext)!;
const user = context.state.user;
const loading = context.state.loading;
const dispatch = context.dispatch;
*/

console.log("Render Edit User")
  return (
    <>
    <div>EditUser</div>
      <h3>Username: {username}</h3>
      <p>Email: {email}</p>
    <div>
          <label>Username</label>
          <input
            value={username}
            onChange={(e) => dispatch({type:"UPDATE_USER" , payload: {username : e.target.value}})}
          />
        </div>

        <div>
          <label>Email</label>
          <input
            value={email}
            onChange={(e) => dispatch({type:"UPDATE_USER" , payload: {email : e.target.value}})}
          />
        </div>
        </>
  )
}
