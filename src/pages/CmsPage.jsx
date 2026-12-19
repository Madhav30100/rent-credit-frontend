import { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';

const API = 'https://rent-credit-backend.onrender.com';

const CmsPage = ({ defaultSlug }) => {
  const params = useParams();
  const slug = params.slug || defaultSlug;
  const [page, setPage] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchPage = async () => {
      try {
        const res = await axios.get(`${API}/api/v1/cms/pages/${slug}`);
        setPage(res.data);
      } catch (e) {
        setError('Page content not available yet.');
      }
    };
    fetchPage();
  }, [slug]);

  if (error) return <p style={{ color: '#f87171' }}>{error}</p>;
  if (!page) return <p>Loading...</p>;

  return (
    <div>
      <h1 style={{ marginBottom: '20px' }}>{page.title}</h1>
      {(page.sections || []).map((s, i) => (
        <div key={i} style={{ marginBottom: '24px', background: '#111c33', padding: '20px', borderRadius: '10px' }}>
          {s.heading && <h2 style={{ color: '#4ade80' }}>{s.heading}</h2>}
          {s.body && <p style={{ color: '#cbd5e1', lineHeight: '1.6' }}>{s.body}</p>}
        </div>
      ))}
    </div>
  );
};

export default CmsPage;