import React from 'react'
import { useAuth } from '../context/AuthContext'

const Profile = () => {

  const {user , loading, isAuthenticated, logout} = useAuth();

  if(loading){
    return <h1>Loading...</h1>
  }

  if(!isAuthenticated){
    return <div>Not Logged In</div>
  }
  return (
    <div>
      <h1>Profile</h1>
      <p>Name: {user.name}</p>
      <p>Email: {user.email}</p>
      <button onClick={logout}>Logout</button>
    </div>
  )
}

export default Profile
