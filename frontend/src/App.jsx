import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import './App.css'

import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import HomePage from './pages/HomePage';
import SpotPage from './pages/SpotPage';
import UserProfile from './pages/UserProfile';
import AddSpotPage from './pages/AddSpotPage';
import ProtectedRoute from './pages/ProtectedRoute.jsx';
import PassportPage from './pages/PassportPage.jsx';

function App() {
    return (
        <Router>
            <Routes>
                {/*public routes*/}
                <Route path="/" element={<HomePage/>} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />
                <Route path={"/spots/:id"} element={<SpotPage/>} />
                {/*protected routes*/}
                <Route path='/add-spot' element={<ProtectedRoute><AddSpotPage /></ProtectedRoute>} />
                <Route path="/profile" element={<ProtectedRoute><UserProfile /></ProtectedRoute>} />
                <Route path='/passport' element={<ProtectedRoute><PassportPage /></ProtectedRoute>} />
            </Routes>
        </Router>
    );
}
export default App;