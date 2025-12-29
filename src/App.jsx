import './App.css'
import React from 'react'
import Home from './component/Home/Home' 
import About from './component/about/About'
import Portfolio from './component/portfolio/Portfolio'
import Conatct from './component/conatct/conatct'
import Layout from './component/Layout/Layout'
import 'bootstrap/dist/css/bootstrap.min.css';
import '@fortawesome/fontawesome-free/css/all.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

import { createBrowserRouter ,RouterProvider  } from 'react-router-dom'

const routers = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'about', element: <About /> },
      { path: 'portfolio', element: <Portfolio /> },
      { path: 'conatct', element: <Conatct/> },
    ],
  },
])

export default function App() {
  return <>

<RouterProvider router={routers}></RouterProvider>
  </>
 
}
