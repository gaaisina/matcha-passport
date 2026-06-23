import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import './App.css'

import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import HomePage from './pages/HomePage';
import SpotPage from './pages/SpotPage';

function App() {
    return (
        <Router>
            <Routes>
                {/*public routes*/}
                <Route path="/" element={<HomePage/>} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />
                <Route path={"/spots/:id"} element={<SpotPage/>} />

            </Routes>
        </Router>
    );
}
export default App;