import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import page2Image from '../assets/page2_anime.png';

const InvitationPage = () => {
    const navigate = useNavigate();

    return (
        <div className="invitation-container">

            <motion.div
                initial={{ x: -200, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="invitation-content"
            >

                <button
                    onClick={() => navigate('/events')}
                    className="invitation-btn"
                >
                    कार्यक्रम विवरण
                </button>
            </motion.div>
        </div>
    );
};

export default InvitationPage;
