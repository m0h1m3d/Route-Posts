import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './App.css'
import Home from './Features/Home/Home'
import Layout from './Components/Layout/Layout'
import Profile from './Features/Profile/Profile'
import RegisterC from './Features/Auth/Register/RegisterC'

function App() {

  const routes = createBrowserRouter([
    {path: '/', element: <Home ></Home>},
    {element: <Layout></Layout>, children: [
      {path: '/profile', element: <Profile></Profile>},
      {path: '/register', element: <RegisterC></RegisterC>},
    ]},
  ])


  return (
    <>
    <RouterProvider router={routes} >
    </RouterProvider>
    </>
  )
}

export default App
