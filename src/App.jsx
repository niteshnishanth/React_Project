import { useState } from 'react';
import './App.css';
import { Routes, Route } from 'react-router-dom';
import Homepage from './Components/Homepage';
import About from './Components/About';
import Contact from './Components/Contact';
import Login from './Components/Login';
import Page1 from './Components/Page1';
import Page2 from './Components/Page2';
import Navbar from './Components/Navbar';
import Page3 from './Components/Page3';
import SignUp from './Components/Signup';
import SuperUser from './Components/SuperUser';
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState("");
  const loginUser = isLoggedIn !== '';
  
  return (
    <div>
      <Navbar isLoggedIn={isLoggedIn} />    
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/Homepage" element={<Homepage />} />
        <Route path="/Login" element={<Login setIsLoggedIn={setIsLoggedIn} />} />
        <Route path="/SignUp" element={<SignUp />} />
        <Route path="/Contact" element={<Contact />} />
        <Route path="/About" element={<About />} />
        <Route path="/Page1" element={<Page1 />} />
        <Route path="/Page2" element={<Page2 />} />
        {loginUser && <Route path="/Page3" element={<Page3 />} />}
        {isLoggedIn === "nitesh nitesh" && <Route path="/SuperUser" element={<SuperUser />} />}
      </Routes>
    </div>
  );
}
export default App;