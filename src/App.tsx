import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './App.css'
import Home from './Features/Home/Home'
import Layout from './Components/Layout/Layout'
import Profile from './Features/Profile/Profile'
import {ToastContainer} from 'react-toastify';
import Feed from './Features/Feed/Feed'
import ProtectedRoute from './Components/Ui/ProtectedRoute'
import Notifications from './Features/Notifications/Notifications'
import MainRoute from './Components/Ui/MainRoute'

function App() {

  const routes = createBrowserRouter([
    {path: '/', element: <MainRoute><Home ></Home></MainRoute>},
    {element: <Layout></Layout>, children: [
      {path: '/profile', element: <ProtectedRoute><Profile></Profile></ProtectedRoute>},
      {path: '/feed', element: <ProtectedRoute><Feed></Feed></ProtectedRoute>},
      {path: '/notifications', element: <ProtectedRoute><Notifications></Notifications></ProtectedRoute>},
      {path: '/profile', element: <ProtectedRoute><Profile></Profile></ProtectedRoute>},
    ]},
  ])


  return (
    <>
    <ToastContainer />
    <RouterProvider router={routes} >
    </RouterProvider>
    </>
  )
}

export default App
