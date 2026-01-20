import React from 'react';

import { Routes, Route } from "react-router-dom";
//import Signup from "./Components/Signup";
//import Login from "./Components/Login";
import EmployeeList from "./Components/EmployeeList";
import EditEmployee from "./Components/EditEmployee";
import './index.css';
import AuthPage from './Components/AuthPage';

function App() {
  return (
    <div className="max-w-4xl mx-auto mt-8 p-4">
      <Routes>
       
        <Route path="/employees" element={<EmployeeList />} />
        <Route path="/edit/:id" element={<EditEmployee />} />

        <Route path='/' element={<AuthPage />} />
      </Routes>
    </div>
  );
}

export default App;
