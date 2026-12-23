import { useContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

const API = 'https://rent-credit-backend.onrender.com';

const Dashboard = () => {
    const { user, token, logout, loading } = useContext(AuthContext);
    const [agreements, setAgreements] = useState([]);
    const [properties, setProperties] = useState([]);
    const [landlordTxns, setLandlordTxns] = useState([]);

    // Add property form state
    const [title, setTitle] = useState('');
    const [address, setAddress] = useState('');
    const [rentAmount, setRentAmount] = useState('');

    const navigate = useNavigate();

    useEffect(() => {
        if (!loading && !user) {
            navigate('/login');
            return;
        }
        if (loading) return;

        const fetchData = async () => {
            try {
                if (user.role === 'tenant') {
                    const res = await axios.get(`${API} / api / v1 / agreements`, {
                        headers: { Authorization: `Bearer ${token}` }
                    });
                    setAgreements(res.data);
                } else if (user.role === 'landlord') {
                    const [propRes, txnRes] = await Promise.all([
                        axios.get(`${API} / api / v1 / properties`, {
                            headers: { Authorization: `Bearer ${token}` }
                        }),
                        axios.get(`${API} / api / v1 / transactions / landlord`, {
                            headers: { Authorization: `Bearer ${token}` }
                        })
                    ]);
                    setProperties(propRes.data);
                    setLandlordTxns(txnRes.data);
                }
            } catch (error) {
                console.error("Error fetching data:", error);
            }
        };

        fetchData();
    }, [user, token, navigate, loading]);

    const handleAddProperty = async (e) => {
        e.preventDefault();
        try {
            await axios.post(
                `${API}/api/v1/properties`,
                { title, address, rentAmount: Number(rentAmount) },
                { headers: { Authorization: `Bearer ${token}` } }
            );
            alert('Property added successfully!');
            setTitle('');
            setAddress('');
            setRentAmount('');
            // Refresh list
            const res = await axios.get(`${API} / api / v1 / properties`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setProperties(res.data);
        } catch (error) {
            alert(error.response?.data?.error || 'Failed to add property');
        }
    };

    const handlePayRent = async (agreementId) => {
        try {
            const response = await axios.post(
                `${API} / api / v1 / transactions / pay`,
                { agreementId },
                { headers: { Authorization: `Bearer ${token}` } }
            );
            alert(`Payment Successful! You earned ₹${response.data.cashbackEarned} cashback!`);
            window.location.reload();
        } catch (error) {
            console.error("Payment failed:", error);
            alert(`Payment failed: ${error.response?.data?.error || 'Check console'}`);
        }
    };

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    if (loading) return <div>Loading...</div>;
    if (!user) return null;

    {
        user.role === 'admin' && (
            <link to="/admin" style={{ display: 'inline-block', marginTop: '10px', padding: '8px 14px', background: '#22c55e', color: '#fff', textDecoration: 'none', borderRadius: '6px' }} />
        )
    }

    return (
        <div style={{ padding: '50px', maxWidth: '800px', margin: 'auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h1>Welcome, {user.fullName}!</h1>
                <button onClick={handleLogout} style={{ padding: '10px', background: 'red', color: 'white', cursor: 'pointer' }}>
                    Logout
                </button>
            </div>

            <div style={{ marginTop: '20px', padding: '20px', background: '#f0f0f0', borderRadius: '8px', color: 'black' }}>
                <h3>Your Role: <strong>{user.role.toUpperCase()}</strong></h3>
            </div>

            {/* TENANT VIEW */}
            {user.role === 'tenant' && (
                <div style={{ marginTop: '30px' }}>
                    <h2>Your Rent Agreements</h2>
                    {agreements.length === 0 ? (
                        <p>You have no active agreements.</p>
                    ) : (
                        agreements.map((agreement) => (
                            <div key={agreement._id} style={{ border: '1px solid gray', padding: '15px', marginBottom: '10px', color: 'black' }}>
                                <p><strong>Property:</strong> {agreement.propertyId ? agreement.propertyId.title : 'Property Deleted/Not Found'}</p>
                                <p><strong>Rent Amount:</strong> ₹{agreement.rentAmount}</p>
                                <p><strong>Status:</strong> {agreement.status}</p>
                                {agreement.status === 'pending' && (
                                    <button
                                        onClick={() => handlePayRent(agreement._id)}
                                        style={{ padding: '8px', background: 'green', color: 'white', cursor: 'pointer', marginTop: '10px' }}
                                    >
                                        Pay Rent Now
                                    </button>
                                )}
                            </div>
                        ))
                    )}
                </div>
            )}

            {/* LANDLORD VIEW */}
            {user.role === 'landlord' && (
                <div style={{ marginTop: '30px' }}>
                    <h2>Add New Property</h2>
                    <form onSubmit={handleAddProperty} style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '30px' }}>
                        <input
                            type="text"
                            placeholder="Property Title (e.g. 2BHK Apartment)"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            required
                            style={{ padding: '8px' }}
                        />
                        <input
                            type="text"
                            placeholder="Address"
                            value={address}
                            onChange={(e) => setAddress(e.target.value)}
                            required
                            style={{ padding: '8px' }}
                        />
                        <input
                            type="number"
                            placeholder="Monthly Rent (₹)"
                            value={rentAmount}
                            onChange={(e) => setRentAmount(e.target.value)}
                            required
                            style={{ padding: '8px' }}
                        />
                        <button type="submit" style={{ padding: '10px', background: 'blue', color: 'white', cursor: 'pointer' }}>
                            Add Property
                        </button>
                    </form>

                    <h2>My Properties</h2>
                    {properties.length === 0 ? (
                        <p>No properties added yet.</p>
                    ) : (
                        properties.map((property) => (
                            <div key={property._id} style={{ border: '1px solid gray', padding: '15px', marginBottom: '10px', color: 'black' }}>
                                <p><strong>{property.title}</strong></p>
                                <p>{property.address}</p>
                                <p>Rent: ₹{property.rentAmount} | Status: {property.status}</p>
                                <p style={{ fontSize: '12px', color: '#555' }}>Property ID: {property._id}</p>
                            </div>
                        ))
                    )}

                    <h2 style={{ marginTop: '30px' }}>Incoming Payments</h2>
                    {landlordTxns.length === 0 ? (
                        <p>No payments received yet.</p>
                    ) : (
                        landlordTxns.map((txn) => (
                            <div key={txn._id} style={{ border: '1px solid gray', padding: '15px', marginBottom: '10px', color: 'black' }}>
                                <p><strong>Tenant:</strong> {txn.tenantId?.fullName || 'Unknown'}</p>
                                <p><strong>Amount Received:</strong> ₹{txn.amount}</p>
                                <p><strong>Status:</strong> {txn.paymentStatus}</p>
                            </div>
                        ))
                    )}
                </div>
            )}
        </div>
    );
};

export default Dashboard;