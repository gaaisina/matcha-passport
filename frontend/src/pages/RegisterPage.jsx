import { useNavigate } from 'react-router-dom';
import { useState } from 'react'
import '../styles/RegisterPage.css'
import * as apiService from '../services/apiService.js';

function RegisterPage() {
    // passing the form object to useState, for esaiser management
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();


    const handleRegister = (e) => {
        e.preventDefault();
        setError('');

        // create a user accounnt
        apiService.register(username, email, password)
            // function that will automatically login the user and redorect them to the homepage
            .then(data => {
                localStorage.setItem('token', data.token);
                navigate('/');
            })
            .catch(error => setError(error.message))
    }


    return (

        <main className='register-section'>
            <div className="register-card">
                <h1>Register</h1>
                {error && <p style={{color: '#F2EDE3'}}>{error}</p>}
                <form onSubmit={handleRegister}>
                    <div>
                        <label htmlFor='username'>Username:</label>
                        <input
                            type='text'
                            id='username'
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            required
                        />
                    </div>

                    <div>
                        <label htmlFor='email'>Email:</label>
                        <input
                            type='email'
                            id='email'
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>

                    <div>
                        <label htmlFor='password'>Password:</label>
                        <input
                            type='password'
                            id='password'
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>
                    <button type="submit">Register</button>
                </form>
            </div>
        </main>
    )
}

export default RegisterPage;