import { useState } from 'react'
import './App.css'
import { Route, Routes } from "react-router-dom";
import CreateUser from './Screens/CreateUser'
import Home from './Screens/Home'
import EditUser from './Screens/EditUser'

function App() {
  const [count, setCount] = useState(0)

  return (
    
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/createUser" element={<CreateUser />} />
      <Route path="/editUser/:id" element={<EditUser />} />
    </Routes>
    
  )
}

export default App;
