import React from 'react'
import UserContextProvider from './context/UserContextProvider'
import Login from './component/Login'
import Profile from './component/Profile'

function Context() {
  return (
   <UserContextProvider>
    <h1>Context</h1>
    <Login/>
    <Profile/>
   </UserContextProvider>
  )
}

export default Context