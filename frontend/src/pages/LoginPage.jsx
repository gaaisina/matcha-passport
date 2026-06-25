
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import * as apiService from '../services/apiService';
import '../styles/LoginPage.css'

function LoginPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault();
        setError('');
        apiService.login(email, password)
            .then(data => {
                localStorage.setItem('token', data.token)
                setIsLoggedIn(true)
                navigate('/');
            })
            .catch(error => setError(error.message))
    }
    return (
            <main className='login-section'>
                <div className='login-card'>
                    <h1>Login</h1>
                {/*    render the error if there is one*/}
                    {error && <p style={{color: '#F2EDE3'}}>{error}</p>}

                    <form onSubmit={handleLogin}>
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
                            <label htmlFor="password">Password:</label>
                            <input
                                type='password'
                                id='password'
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </div>
                        <button type="submit">Login</button>
                    </form>
                </div>
            </main>
    )
}

export default LoginPage;