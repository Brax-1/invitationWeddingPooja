import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import baanImg from '../assets/baan.png';
import lagnaImg from '../assets/lagan.png';
import sangeetImg from '../assets/sangeet.png';
import agmanImg from '../assets/agman.png';
import vidaiImg from '../assets/vidai.png';

const ceremonyData = {
    baan: { title: 'बान', image: baanImg, desc: 'प्यार और सुनहरे रंगों की एक परंपरा।' },
    lagna: { title: 'लगन', image: lagnaImg, desc: 'एक सुंदर शुरुआत के लिए ईश्वर का आशीर्वाद।' },
    sangeet: { title: 'महिला संगीत', image: sangeetImg, desc: 'नृत्य, संगीत और मिलन का जश्न।' },
    baraat: { title: 'बारात आगमन', image: agmanImg, desc: 'खुशियों और अपनेपन की दावत।' },
    bidai: { title: 'बिदाई', image: vidaiImg, desc: 'महिलाओं के लिए एक भव्य उत्सव।' },
};

const CeremonyPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const ceremony = ceremonyData[id];

    if (!ceremony) return <div>समारोह नहीं मिला</div>;

    return (
        <div className="ceremony-container">

            <div>
                <img src={ceremony.image} alt={ceremony.title} className="ceremony-img" />
            </div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="glass-panel ceremony-details-panel"
            >
                <p className="ceremony-description">
                    {ceremony.desc}
                </p>

                <button
                    onClick={() => navigate('/events')}
                    className="btn-premium w-full text-sm"
                >
                    मुख्य पृष्ठ
                </button>
            </motion.div>
        </div>
    );
};

export default CeremonyPage;
