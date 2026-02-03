import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocation } from 'react-router-dom';

const Layout = ({ children }) => {
    const location = useLocation();

    return (
        <div className="app-container">
            <AnimatePresence mode="wait">
                <motion.div
                    key={location.pathname}
                    initial={{ opacity: 0, scale: 10 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 10 }}
                    transition={{ duration: 0.5, ease: 'easeInOut' }}
                    className="content-wrapper"
                >
                    {children}
                </motion.div>
            </AnimatePresence>
        </div>
    );
};

export default Layout;
