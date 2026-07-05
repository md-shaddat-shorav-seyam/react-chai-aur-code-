import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Layout from './Layout.jsx'
import { Route , RouterProvider, createBrowserRouter, createRoutesFromElements } from 'react-router-dom'
import Home from './components/04router/Home/Home.jsx'
import About from './components/04router/About/About.jsx'
import Contact from './components/04router/Contract/Contract.jsx'
import User from './components/04router/User/User.jsx'
import Github, { githubInfoLoader } from './components/04router/Github/Github.jsx'

const router = createBrowserRouter(
  // createRoutesFromElements(
  //   <Route path="/" element={<Layout />} >
  //     <Route index element={<Home />} />
  //     <Route path='about' element={<About />} />
  //     <Route path='contact' element={<Contact />} />
  //     <Route path='user/:userid' element={<User />} />
  //     <Route 
  //     loader={githubInfoLoader}
  //     path='github' 
  //     element={<Github />}

  //      />
  //   </Route>
  // )


createRoutesFromElements(
    <Route path="/" element={<App />} >
     
    </Route>
  )

)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <>
     
      <RouterProvider router={router} />
    </>
  </StrictMode>,
)
