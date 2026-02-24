import React from "react"; 
import {  Routes, Route } from "react-router-dom";
import CollegeDetails from "./CollegeDetails"; 
import LoginPortal from "./LoginPortal";
import { HashRouter } from 'react-router-dom';
const App = () => {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<LoginPortal />} />
        <Route path="/CollegeDetails" element={<CollegeDetails />} />
      </Routes>
    </HashRouter>
  );
};
export default App; 