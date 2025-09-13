import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './App.css'
import App from './App.jsx'
import {
createBrowserRouter,
RouterProvider
}from "react-router-dom"
import HomePage from './pages/homepage.jsx'
import ProductsPage from './pages/productsPage.jsx'
import About from './components/about.jsx'
import Contact from './components/contact.jsx'


const router = createBrowserRouter([
  {
    path:"/",
    element:<App/>,

    children:[
      {path:"/",
       element:<HomePage/>
      },
        {path:"products",
         element:<ProductsPage/>
        },
        {
          path:"/about",
          element:<About/>
        },{ 
          path: "contact", 
          element: <Contact/>
         }
    ],
    
  }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
