import { Outlet } from "react-router-dom";
import './App.css'
import { Link } from 'react-router-dom'


function App() {
  

  return (
    <>
      <Link to="/sign">Login</Link>
      <Outlet/>
      
    </>
  )
}

export default App
