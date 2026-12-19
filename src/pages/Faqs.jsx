import { useEffect, useState } from 'react';
import axios from 'axios';

const API = 'https://rent-credit-backend.onrender.com';

const Faqs = () => {
    const [faqs, setFaqs] = useState([]);

    useEffect(() => {
        axios.get(`${ API } / api / v1 / cms / faqs`)
            .then(res => setFaqs(res.data))
            .catch(err => console.error(err));
    }, []);

    return (
        <div>
            <h1>Frequently Asked Questions</h1>
            {faqs.length === 0 ? <p>No FAQs added yet.</p> : faqs.map(f => (
                <div key={f._id} style={{ marginBottom: '16px', background: '#111c33', padding: '16px', borderRadius: '8px' }}>
                    <h3>{f.question}</h3>
                    <p style={{ color: '#cbd5e1' }}>{f.answer}</p>
                </div>
            ))}
        </div>
    );
};

export default Faqs;