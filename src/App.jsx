import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import SendMessage from './pages/SendMessage';
import ViewData from './pages/ViewData';
import './App.css';

const App = () => {
    return (
        <Router>
            <div className="App">
                <Routes>
                    <Route path="/" element={<SendMessage />} />
                    <Route path="/view-data" element={<ViewData />} />
                </Routes>
            </div>
        </Router>
    );
};

export default App;