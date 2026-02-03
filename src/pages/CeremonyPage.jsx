import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import haldiImg from '../assets/haldi.png';
import ganeshImg from '../assets/ganesh.png';
import sangeetImg from '../assets/sangeet.png';
import preetibhojImg from '../assets/preetibhoj.png';
import receptionImg from '../assets/reception.png';

const ceremonyData = {
    haldi: { title: 'हल्दी समारोह', image: haldiImg, desc: 'प्यार और सुनहरे रंगों की एक परंपरा।' },
    ganesh: { title: 'गणेश पूजन', image: ganeshImg, desc: 'एक सुंदर शुरुआत के लिए ईश्वर का आशीर्वाद।' },
    sangeet: { title: 'संगीत संध्या', image: sangeetImg, desc: 'नृत्य, संगीत और मिलन का जश्न।' },
    preetibhoj: { title: 'प्रीति भोज', image: preetibhojImg, desc: 'खुशियों और अपनेपन की दावत।' },
    reception: { title: 'स्वागत समारोह', image: receptionImg, desc: 'नवदंपति के स्वागत के लिए भव्य उत्सव।' },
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
                    "{ceremony.desc}"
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
