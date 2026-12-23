import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import PublicLayout from './components/PublicLayout';
import CmsPage from './pages/CmsPage';
import Faqs from './pages/Faqs';
import AdminPanel from './pages/AdminPanel';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route element={<PublicLayout />}>
            <Route path="/" element={<Landing />} />
            <Route path="/about" element={<CmsPage defaultSlug="about" />} />
            <Route path="/services" element={<CmsPage defaultSlug="services" />} />
            <Route path="/blog" element={<CmsPage defaultSlug="blog" />} />
            <Route path="/careers" element={<CmsPage defaultSlug="careers" />} />
            <Route path="/partners" element={<CmsPage defaultSlug="partners" />} />
            <Route path="/testimonials" element={<CmsPage defaultSlug="testimonials" />} />
            <Route path="/contact" element={<CmsPage defaultSlug="contact" />} />
            <Route path="/privacy" element={<CmsPage defaultSlug="privacy" />} />
            <Route path="/terms" element={<CmsPage defaultSlug="terms" />} />
            <Route path="/faqs" element={<Faqs />} />
          </Route>

          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="*" element={<Navigate to="/" />} />
          <Route path="/admin" element={<AdminPanel/>}/>
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;