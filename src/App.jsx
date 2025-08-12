import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";


import Home from "./Pages/Home";
import AddMood from "./Pages/AddMood";
import MoodHistory from "./Pages/MoodHistory";
import About from './Pages/About';
import GetStarted from "./Pages/GetStarted";



const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/add" element={<AddMood />} />
        <Route path="/history" element={<MoodHistory />} /> 
       
      <Route path="/about" element={<About />} />
      <Route path="/get-started" element={<GetStarted />} />
     
      <Route path="/edit/:id" element={<AddMood />} />

      </Routes>
    </Router>
  )}


export default App;
