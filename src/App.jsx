import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import InvitationPage from './pages/InvitationPage';
import EventsPage from './pages/EventsPage';
import CeremonyPage from './pages/CeremonyPage';
import ThankYouPage from './pages/ThankYouPage';

function App() {
    return (
        <Router>
            <Layout>
                <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/invitation" element={<InvitationPage />} />
                    <Route path="/events" element={<EventsPage />} />
                    <Route path="/ceremony/:id" element={<CeremonyPage />} />
                    <Route path="/thank-you" element={<ThankYouPage />} />
                </Routes>
            </Layout>
        </Router>
    );
}

export default App;
