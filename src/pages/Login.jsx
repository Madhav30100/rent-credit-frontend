import { userState, userContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { useState } from 'react';
import { useContext } from 'react';

const Login = () => {
    const [mobileNumber, setMobileNumber] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const navigate = useNavigate();
    const { login } = useContext(AuthContext);

    const handleSubmit = async (e) => {
        e.preventDefault();
        console.log("Button clicked", mobileNumber)
        try {
            const response = await axios.post('https://rent-credit-backend.onrender.com//api/v1/auth/login', {
                mobileNumber,
                password
            });

            console.log("Success", response.data)
            // Save user and token to Context
            login(response.data.user, response.data.token);

            // Redirect to dashboard
            navigate('/dashboard');
        } catch (err) {
            console.log("Error occured:", err)
            setError(err.response?.data?.error || 'Login failed');
        }
    };

    return (
        <div style={{ padding: '50px', maxWidth: '400px', margin: 'auto' }}>
            <h2>Login to RentCredit</h2>
            {error && <p style={{ coloe: 'red' }}>{error}</p>}

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <input type="text"
                    placeholder='Mobile Number'
                    value={mobileNumber}
                    onChange={(e) => setMobileNumber(e.target.value)}
                    required />
                <input
                    type="password"
                    placeholder='Password'
                    value={password}
                    onChange={(e) => setPassword(e.target.value)} required />

                <button type='submit' style={{ padding: '10px', background: 'blue', color: 'white', cursor: 'pointer' }}>
                    Login
                </button>
            </form>

            <p style={{ marginTop:'20px'}}>Don't have an account? <Link to='/register'>Register here</Link></p>
        </div>
    );
};

export default Login;