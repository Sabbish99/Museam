import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter, RouterProvider } from 'react-router'

import Layout from './Layout.jsx'
import Home from './Home.jsx'
import Places from './Places/Places.jsx'
import Logout from './Logout/Logout.jsx'


const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout></Layout>,
    children: [
      {
        index: true,
        element: <Home></Home>
      },
      {
        path: '/places',
        element: <Places></Places>
      },
      {
        path: '/logout',
        element: <Logout></Logout>
      }
    ]

  }
])


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}></RouterProvider>
  </StrictMode>,
)
