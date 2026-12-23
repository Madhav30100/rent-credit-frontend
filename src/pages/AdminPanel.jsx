import { useContext, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

const API = 'https://rent-credit-backend.onrender.com';
const SLUGS = ['home', 'about', 'services', 'blog', 'careers', 'contact', 'partners', 'testimonials', 'privacy', 'terms'];

const AdminPanel = () => {
    const { user, token, loading } = useContext(AuthContext);
    const navigate = useNavigate();

    const [tab, setTab] = useState('settings');
    const [settings, setSettings] = useState({
        companyName: 'Kirovva',
        tagline: '',
        email: '',
        phone: '',
        address: '',
        logoUrl: ''
    });

    const [slug, setSlug] = useState('about');
    const [pageTitle, setPageTitle] = useState('');
    const [sections, setSections] = useState([{ heading: '', body: '' }]);
    const [pageStatus, setPageStatus] = useState('published');

    const [faqs, setFaqs] = useState([]);
    const [faqForm, setFaqForm] = useState({ question: '', answer: '', category: '', order: 1, status: 'published' });

    const [message, setMessage] = useState('');
    const [error, setError] = useState('');

    useEffect(() => {
        if (!loading && (!user || user.role !== 'admin')) {
            navigate('/dashboard');
        }
    }, [user, loading, navigate]);

    useEffect(() => {
        if (user?.role !== 'admin' || !token) return;

        axios.get(`${API}/api/v1/cms/settings`)
            .then(res => {
                if (res.data && Object.keys(res.data).length) {
                    setSettings(prev => ({ ...prev, ...res.data }));
                }
            })
            .catch(() => { });

        axios.get(`${API}/api/v1/cms/faqs`)
            .then(res => setFaqs(res.data))
            .catch(() => { });
    }, [user, token]);

    useEffect(() => {
        if (user?.role !== 'admin' || !token) return;
        setMessage('');
        setError('');

        axios.get(`${API}/api/v1/cms/pages/${slug}`)
            .then(res => {
                setPageTitle(res.data.title || '');
                setSections(res.data.sections?.length ? res.data.sections : [{ heading: '', body: '' }]);
                setPageStatus(res.data.status || 'published');
            })
            .catch(() => {
                setPageTitle('');
                setSections([{ heading: '', body: '' }]);
                setPageStatus('published');
            });
    }, [slug, user, token]);

    if (loading) return <div style={{ padding: '40px', color: '#fff' }}>Loading...</div>;
    if (!user || user.role !== 'admin') return null;

    const authHeaders = { headers: { Authorization: `Bearer ${token}`
} };

const saveSettings = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');
    try {
        const res = await axios.put(`${API}/api/v1/cms/admin/settings, settings, authHeaders`);
        setSettings(res.data);
        setMessage('Settings saved successfully.');
    } catch (err) {
        setError(err.response?.data?.error || 'Failed to save settings');
    }
};

const savePage = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');
    try {
        await axios.put(
            `${API}/api/v1/cms/admin/pages/${slug}`,
            {
                title: pageTitle,
                sections: sections.filter(s => s.heading || s.body),
                status: pageStatus
            },
            authHeaders
        );
        setMessage(`Page "${slug}" saved successfully.`);
    } catch (err) {
        setError(err.response?.data?.error || 'Failed to save page');
    }
};

const addFaq = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');
    try {
        const res = await axios.post(`${API}/api/v1/cms/admin/faqs, faqForm, authHeaders`);
        setFaqs(prev => [...prev, res.data]);
        setFaqForm({ question: '', answer: '', category: '', order: 1, status: 'published' });
        setMessage('FAQ added.');
    } catch (err) {
        setError(err.response?.data?.error || 'Failed to add FAQ');
    }
};
const deleteFaq = async (id) => {
    setMessage('');
    setError('');
    try {
        await axios.delete(`${API}/api/v1/cms/admin/faqs/${id}, authHeaders`);
        setFaqs(prev => prev.filter(f => f._id !== id));
        setMessage('FAQ deleted.');
    } catch (err) {
        setError(err.response?.data?.error || 'Failed to delete FAQ');
    }
};

const updateSection = (index, field, value) => {
    const updated = [...sections];
    updated[index][field] = value;
    setSections(updated);
};

return (
    <div style={{ padding: '40px', maxWidth: '900px', margin: 'auto', color: '#fff', fontFamily: 'Arial, sans-serif', background: '#0b1220', minHeight: '100vh' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <h1>Kirovva Admin CMS</h1>
            <Link to="/dashboard" style={{ color: '#cbd5e1' }}>Back to Dashboard</Link>
        </div>

        {message && <p style={{ color: '#4ade80' }}>{message}</p>}
        {error && <p style={{ color: '#f87171' }}>{error}</p>}

        <div style={{ display: 'flex', gap: '10px', marginBottom: '30px' }}>
            {['settings', 'pages', 'faqs'].map(t => (
                <button key={t} onClick={() => setTab(t)} style={{ padding: '10px 18px', background: tab === t ? '#22c55e' : '#1f2a44', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer', textTransform: 'capitalize' }}>
                    {t}
                </button>
            ))}
        </div>

        {tab === 'settings' && (
            <form onSubmit={saveSettings} style={{ display: 'flex', flexDirection: 'column', gap: '12px', maxWidth: '500px' }}>
                <h2>Site Settings</h2>
                {['companyName', 'tagline', 'email', 'phone', 'address', 'logoUrl'].map(field => (
                    <input
                        key={field}
                        placeholder={field}
                        value={settings[field] || ''}
                        onChange={e => setSettings({ ...settings, [field]: e.target.value })}
                        style={{ padding: '10px' }}
                    />
                ))}
                <button type="submit" style={{ padding: '10px', background: '#22c55e', color: '#fff', border: 'none', cursor: 'pointer' }}>
                    Save Settings
                </button>
            </form>
        )}

        {tab === 'pages' && (
            <form onSubmit={savePage} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <h2>Edit Page</h2>
                <select value={slug} onChange={e => setSlug(e.target.value)} style={{ padding: '10px' }}>
                    {SLUGS.map(s => <option key={s} value={s}>{s}</option>)}
                </select>

                <input placeholder="Page Title" value={pageTitle} onChange={e => setPageTitle(e.target.value)} style={{ padding: '10px' }} />

                {sections.map((sec, idx) => (
                    <div key={idx} style={{ border: '1px solid #334155', padding: '12px', borderRadius: '8px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        <input placeholder={`Heading ${idx + 1}`} value={sec.heading} onChange={e => updateSection(idx, 'heading', e.target.value)} style={{ padding: '8px' }} />
                        <textarea placeholder={`Body ${idx + 1}`} value={sec.body} onChange={e => updateSection(idx, 'body', e.target.value)} rows={4} style={{ padding: '8px' }} />
                        {sections.length > 1 && (
                            <button type="button" onClick={() => setSections(sections.filter((_, i) => i !== idx))} style={{ background: '#7f1d1d', color: '#fff', padding: '6px', border: 'none', cursor: 'pointer' }}>
                                Remove Section
                            </button>
                        )}
                    </div>
                ))}

                <button type="button" onClick={() => setSections([...sections, { heading: '', body: '' }])} style={{ padding: '8px', background: '#1f2a44', color: '#fff', border: 'none', cursor: 'pointer' }}>
                    + Add Section
                </button>

                <select value={pageStatus} onChange={e => setPageStatus(e.target.value)} style={{ padding: '10px' }}>
                    <option value="published">published</option>
                    <option value="draft">draft</option>
                </select>

                <button type="submit" style={{ padding: '10px', background: '#22c55e', color: '#fff', border: 'none', cursor: 'pointer' }}>
                    Save Page
                </button>
            </form>
        )}

        {tab === 'faqs' && (
            <div>
                <h2>FAQs</h2>
                <form onSubmit={addFaq} style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxWidth: '500px', marginBottom: '24px' }}>
                    <input placeholder="Question" value={faqForm.question} onChange={e => setFaqForm({ ...faqForm, question: e.target.value })} style={{ padding: '8px' }} required />
                    <textarea placeholder="Answer" value={faqForm.answer} onChange={e => setFaqForm({ ...faqForm, answer: e.target.value })} rows={3} style={{ padding: '8px' }} required />
                    <input placeholder="Category" value={faqForm.category} onChange={e => setFaqForm({ ...faqForm, category: e.target.value })} style={{ padding: '8px' }} />
                    <input type="number" placeholder="Order" value={faqForm.order} onChange={e => setFaqForm({ ...faqForm, order: Number(e.target.value) })} style={{ padding: '8px' }} />
                    <button type="submit" style={{ padding: '10px', background: '#22c55e', color: '#fff', border: 'none', cursor: 'pointer' }}>
                        Add FAQ
                    </button>
                </form>

                {faqs.map(f => (
                    <div key={f._id} style={{ border: '1px solid #334155', padding: '12px', marginBottom: '10px', borderRadius: '8px' }}>
                        <strong>{f.question}</strong>
                        <p style={{ color: '#cbd5e1' }}>{f.answer}</p>
                        <button onClick={() => deleteFaq(f._id)} style={{ background: '#7f1d1d', color: '#fff', padding: '6px 12px', border: 'none', cursor: 'pointer' }}>
                            Delete
                        </button>
                    </div>
                ))}
            </div>
        )}
    </div>
);
};

export default AdminPanel;