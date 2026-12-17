/* ------------------------ Components ---------------------------- */
import App from '../App'
import LandingPage from '../components/pages/landing-page/LandingPage'
// import Homepage from '../pages/home/Homepage'

/* Array of routes */
const routes = [
  {
    path: '/',
    element: <App />,
    children: [
      {path: '/', element: <LandingPage/>}
    ]
  },
]

export default routes
