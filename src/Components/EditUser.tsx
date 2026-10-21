import React, { useState } from 'react'

export default function EditUser() {



  return (
    <>
    <div>EditUser</div>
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
