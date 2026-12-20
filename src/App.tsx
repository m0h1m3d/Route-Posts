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
import PostDetails from './Features/Post-Details/PostDetails'
import MyPosts from './Features/Posts/MyPosts'
// import Community from './Features/Posts/Community'
// import Saved from './Features/Posts/Saved'
// import PostDetails from './Features/Post-Details/PostDetails'

function App() {

  const routes = createBrowserRouter([
    {path: '/', element: <MainRoute><Home ></Home></MainRoute>},
    {element: <Layout></Layout>, children: [
      {path: '/profile', element: <ProtectedRoute><Profile></Profile></ProtectedRoute>},
      {path: '/feed', element: <ProtectedRoute><Feed></Feed></ProtectedRoute>},
      {path: '/notifications', element: <ProtectedRoute><Notifications></Notifications></ProtectedRoute>},
      {path: '/profile/:id', element: <ProtectedRoute><Profile></Profile></ProtectedRoute>},
      {path: '/postdetails/:id', element: <ProtectedRoute><PostDetails></PostDetails></ProtectedRoute>},
      {path: '/myposts', element: <ProtectedRoute><MyPosts></MyPosts></ProtectedRoute>},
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
