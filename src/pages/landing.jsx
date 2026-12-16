import { Link } from 'react-router-dom';

const Landing = () => {
    return (
        <div style={{ minHeight: '100vh', background: '#0b1220', color: '#fff', fontFamily: 'Arial, sans-serif' }}>
            {/* Navbar */}
            <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px 40px', borderBottom: '1px solid #1f2a44' }}>
                <h2 style={{ margin: 0, color: '#4ade80' }}>RentCredit</h2>
                <div style={{ display: 'flex', gap: '12px' }}>
                    <Link to="/login" style={{ padding: '10px 16px', color: '#fff', textDecoration: 'none', border: '1px solid #334155', borderRadius: '6px' }}>
                        Login
                    </Link>
                    <Link to="/register" style={{ padding: '10px 16px', background: '#22c55e', color: '#fff', textDecoration: 'none', borderRadius: '6px', fontWeight: 'bold' }}>
                        Get Started
                    </Link>
                </div>
            </nav>

            {/* Hero */}
            <section style={{ textAlign: 'center', padding: '80px 20px', maxWidth: '900px', margin: 'auto' }}>
                <h1 style={{ fontSize: '48px', marginBottom: '16px' }}>
                    Pay Rent. Build Credit History. Earn Rewards.
                </h1>
                <p style={{ fontSize: '18px', color: '#cbd5e1', lineHeight: '1.6' }}>
                    RentCredit turns your monthly rent into financial recognition. Tenants track rent payments and earn cashback on utility bills, while landlords manage properties and incoming payments from one secure dashboard.
                </p>
                <div style={{ marginTop: '32px', display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
                    <Link to="/register" style={{ padding: '14px 28px', background: '#22c55e', color: '#fff', textDecoration: 'none', borderRadius: '8px', fontWeight: 'bold', fontSize: '16px' }}>
                        Create an Account
                    </Link>
                    <Link to="/login" style={{ padding: '14px 28px', border: '1px solid #94a3b8', color: '#fff', textDecoration: 'none', borderRadius: '8px', fontSize: '16px' }}>
                        Existing User? Login
                    </Link>
                </div>
            </section>

            {/* Onboarding Steps */}
            <section style={{ padding: '60px 20px', maxWidth: '1100px', margin: 'auto' }}>
                <h2 style={{ textAlign: 'center', fontSize: '32px', marginBottom: '40px' }}>How RentCredit Works</h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '20px' }}>
                    {[
                        { step: '1', title: 'Register & Choose Role', desc: 'Create a secure account as a Tenant or Landlord using JWT authentication.' },
                        { step: '2', title: 'Connect Property', desc: 'Landlords list properties; tenants connect to an active rental agreement.' },
                        { step: '3', title: 'Pay Rent Digitally', desc: 'Tenants pay rent from their dashboard and track agreement status in real time.' },
                        { step: '4', title: 'Earn Rewards', desc: 'Eligible on-time payments generate 1% cashback and maintain verified rental records.' },
                    ].map((item) => (
                        <div key={item.step} style={{ background: '#111c33', padding: '24px', borderRadius: '10px', border: '1px solid #1f2a44' }}>
                            <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: '#22c55e', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', marginBottom: '14px' }}>
                                {item.step}
                            </div>
                            <h3 style={{ marginTop: 0 }}>{item.title}</h3>
                            <p style={{ color: '#cbd5e1', lineHeight: '1.5', marginBottom: 0 }}>{item.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Role Cards */}
            <section style={{ padding: '40px 20px 80px', maxWidth: '1000px', margin: 'auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
                <div style={{ background: '#111c33', padding: '30px', borderRadius: '12px', border: '1px solid #1f2a44' }}>
                    <h2 style={{ color: '#4ade80' }}>For Tenants</h2>
                    <ul style={{ color: '#cbd5e1', lineHeight: '1.9', paddingLeft: '20px' }}>
                        <li>View active rent agreements</li>
                        <li>Pay rent securely from your dashboard</li>
                        <li>Earn cashback rewards on eligible payments</li>
                        <li>Maintain digital rent payment history</li>
                    </ul>
                    <Link to="/register" style={{ display: 'inline-block', marginTop: '16px', padding: '12px 20px', background: '#22c55e', color: '#fff', textDecoration: 'none', borderRadius: '6px', fontWeight: 'bold' }}>
                        Join as Tenant
                    </Link>
                </div>

                <div style={{ background: '#111c33', padding: '30px', borderRadius: '12px', border: '1px solid #1f2a44' }}>
                    <h2 style={{ color: '#60a5fa' }}>For Landlords</h2>
                    <ul style={{ color: '#cbd5e1', lineHeight: '1.9', paddingLeft: '20px' }}>
                        <li>Add and manage rental properties</li>
                        <li>Track tenant connections and agreements</li>
                        <li>Monitor incoming rent payments</li>
                        <li>Maintain organized digital rental records</li>
                    </ul>
                    <Link to="/register" style={{ display: 'inline-block', marginTop: '16px', padding: '12px 20px', background: '#3b82f6', color: '#fff', textDecoration: 'none', borderRadius: '6px', fontWeight: 'bold' }}>
                        Join as Landlord
                    </Link>
                </div>
            </section>

            {/* Footer */}
            <footer style={{ borderTop: '1px solid #1f2a44', padding: '24px', textAlign: 'center', color: '#94a3b8', fontSize: '14px' }}>
                RentCredit MVP — Built with MERN Stack (MongoDB, Express, React, Node.js)
            </footer>
        </div>
    );
};

export default Landing;