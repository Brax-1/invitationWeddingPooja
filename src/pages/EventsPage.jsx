import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

const events = [
    { id: 'ganesh', title: 'गणेश पूजन' },
    { id: 'haldi', title: 'हल्दी समारोह' },
    { id: 'sangeet', title: 'संगीत संध्या' },
    { id: 'preetibhoj', title: 'प्रीति भोज' },
    { id: 'reception', title: 'बारात प्रस्थान' },
];

const EventsPage = () => {
    const navigate = useNavigate();

    return (
        <div className="events-container glass-panel">
            <h2 className="events-title">शुभ विवाह कार्यक्रम</h2>

            <div className="events-grid">
                {events.map((event, index) => (
                    <motion.div
                        key={event.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1, duration: 0.5 }}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => navigate(`/ceremony/${event.id}`)}
                        className="glass-panel event-card"
                    >
                        <h3 className="event-card-title">{event.title}</h3>
                    </motion.div>
                ))}
            </div>

            <button
                onClick={() => navigate('/thank-you')}
                className="btn-premium w-full mt-8 shadow-inner"
            >
                समाप्त
            </button>
        </div>
    );
};

export default EventsPage;
