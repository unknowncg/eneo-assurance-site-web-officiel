import { createBrowserRouter } from 'react-router-dom'
import MainLayout from '../layouts/MainLayout'
import Home from '../pages/Home'
import About from '../pages/About'
import Services from '../pages/Services'
import Appointment from '../pages/Appointment'
import Contact from '../pages/Contact'

/**
 * Configuration centralisée des routes (chemins en français).
 */
export const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'a-propos', element: <About /> },
      { path: 'services', element: <Services /> },
      { path: 'rendez-vous', element: <Appointment /> },
      { path: 'contact', element: <Contact /> },
    ],
  },
])
