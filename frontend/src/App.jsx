import './App.css'
import { Route, Routes } from 'react-router';
import Home from './Home';
import  Signup from './Signup';
import  Login from './Login';
import { CookiesProvider } from "react-cookie";

function App() {

  return (
    <>
 
      <CookiesProvider> 
        <Routes>
          <Route path='/' element={<Home />}></Route>
          <Route path='/signup' element={<Signup />}></Route>
          <Route path='/login' element={<Login />}></Route>
        </Routes>
        </CookiesProvider>
    
    </>
  )
}

export default App
