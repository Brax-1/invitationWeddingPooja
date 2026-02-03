import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

const ThankYouPage = () => {
    const navigate = useNavigate();

    return (
        <div className="thank-you-container">
            <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, ease: 'easeOut' }}
                className="glass-panel thank-you-panel"
            >
                <h2 className="thank-you-title">धन्यवाद!</h2>
                <p className="thank-you-message">
                    रिश्तों के इस नए सफर में, आपकी उपस्थिति हमारा सौभाग्य होगी, <br />स्नेह और आशीर्वाद देने हेतु, आप सपरिवार सादर आमंत्रित हैं।
                </p>

                <button
                    onClick={() => navigate('/')}
                    className="btn-premium w-full"
                >
                    मुख्य पृष्ठ
                </button>
            </motion.div>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 2 }}
                className="thank-you-signature"
            >
                ~ सप्रेम, पूजा और हर्ष ~
            </motion.div>
        </div>
    );
};

export default ThankYouPage;
