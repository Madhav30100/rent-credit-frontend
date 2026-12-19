import { useState  } from "react";
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

const Register = () => {
    const [formData, setFormData] = useState({
    fullName:'',
    mobileNumber:'',
    email:'',
    password:'',
    role:'tenant'
    });
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData,[e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            // Send data to your Express Backend!
            await axios.post('https://rent-credit-backend.onrender.com/api/v1/auth/register',formData);
            alert('Registration successful! please login!');
            navigate('/login');
        } catch (err) {
            setError(err.response?.data?.error || 'Registration failed');
        }
    };

    return(
    <div style={{ padding:'50px',maxWidth:'400px',margin:'auto'}}>
        <h2>Create your Kirovva Account</h2>
        {error && <p style={{ color:'red' }}>{error}</p>}

        <form onSubmit={handleSubmit} style={{ display:'flex',flexDirection:'column',gap:'10px'}}>
            <input type="text" name="fullName" placeholder="Full Name" onChange={handleChange} required />
            <input type="text" name="mobileNumber" placeholder="Mobile no." onChange={handleChange} required />
            <input type="email" name="email" placeholder="Email(optional)" onChange={handleChange}/>
            <input type="password" name="password" placeholder="password" onChange={handleChange} required/>

            <select name="role" onChange={handleChange} value={formData.role}>
                <option value="tenant">I am a Tenant</option>
                <option value="landlord">I am a landlord</option>
            </select>

            <button type="submit" style={{ padding:'10px',background:'green',color:'white',cursor:'pointer' }}>
                Register
            </button>
        </form>

        <p>Already have an account? <Link to="/login">Login here</Link></p>
    </div>
    );
};

export default Register;