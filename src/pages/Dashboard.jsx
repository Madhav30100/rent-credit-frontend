import { useContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

const Dashboard = () => {
    const { user, token, logout, loading } = useContext(AuthContext);
    const [agreements, setAgreements] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        if (!loading && !user) {
            navigate('/login');
            return;
        }

        if (loading) return;

        const fetchAgreements = async () => {
            try {
                const response = await axios.get('https://rent-credit-backend.onrender.com//api/v1/agreements', {
                    headers: { Authorization: `Bearer ${token}` }
                });
                setAgreements(response.data);
            } catch (error) {
                console.error("Error fetching agreements:", error);
            }
        };

        fetchAgreements();
    }, [user, token, navigate, loading]);

    const handlePayRent = async (agreementId) => {
        try {
            // Call the backend transaction route we built earlier
            const response = await axios.post('https://rent-credit-backend.onrender.com//api/v1/transactions/pay',
                { agreementId },
                { headers: { Authorization: `Bearer ${token}` } }
            );

            // Show the cashback alert!
            alert(`Payment Successful! You earned ₹${response.data.cashbackEarned} cashback!`);

            // Refresh the page to show the new 'active' status
            window.location.reload();
        } catch (error) {
            console.error("Payment failed:", error);
            const errorMsg = error.response.data?.error || "Unknown error occured";
            alert(`Payment failed. ${errorMsg}`);
        }
    };

    if (loading) return <div>Loading...</div>

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    if (!user) return null;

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

            {user.role === 'tenant' && (
                <div style={{ marginTop: '30px' }}>
                    <h2>Your Rent Agreements</h2>

                    {/* We check the length of the ARRAY here */}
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
        </div>
    );
};

export default Dashboard;