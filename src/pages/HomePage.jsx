import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import page1Image from '../assets/page1.png';

const HomePage = () => {
    const navigate = useNavigate();

    return (
        <div
            onClick={() => navigate('/invitation')}
            className="home-container"
        >
            <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                className="home-content"
            >
                <h1 className="home-heading">
                    श्री गणेशाय नमः
                </h1>
                <p className="home-welcome-msg">
                    खुशियों के इस शुभ अवसर पर आपका सप्रेम स्वागत है।
                </p>
                <div className="home-btn-wrapper">
                    <button
                        className="home-open-btn"
                        onClick={(e) => {
                            e.stopPropagation();
                            navigate('/invitation');
                        }}
                    >
                        निमंत्रण खोलें
                    </button>
                </div>
            </motion.div>
        </div>
    );
};

export default HomePage;
