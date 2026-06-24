import {useState, useEffect } from 'react'
import {useNavigate, useParams, Link} from 'react-router-dom'
import '../styles/UserProfile.css'
import Navbar from '../components/Navbar.jsx'
import {getUserById, editUser, deleteUser} from '../services/apiService'

function UserProfile() {
    const [user, setUser] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState('');

    const navigate = useNavigate();
    const {id} = useParams();

    useEffect(() => {
        getUserById(id)
            .then(data => {
                setUser(data);
                setIsLoading(false);
            })
            .catch(error => {
                setError(error.message)
            })
    }, [id])

    const handleLogout = () => {
        localStorage.removeItem('token');
        navigate('/', {replace: true})
    }

    if (isLoading)
        return <div>Loading user...</div>
    // if there is an error, show the error
    if (error)
        return <div style={{color: 'red'}}>{error}</div>
    if (!user)
        return <div>User not found...</div>

    return (
        <div className='profile-page'>
            <Navbar/>
            <div className="profile-fields">
                <div className="profile-field">
                    <span className="field-label">Username</span>
                    <span className="field-value">{user.username}</span>
                </div>
                <div className="profile-field">
                    <span className="field-label">Email</span>
                    <span className="field-value">{user.email}</span>
                </div>
            </div>

            <div className="profile-actions">
                <button className="btn-primary" onClick={() => navigate('/profile/edit')}>
                    Edit Profile
                </button>

                <button className="btn-danger" onClick={handleDelete}>
                    Delete Account
                </button>

                <button className="btn-secondary" onClick={handleLogout}>
                    Log Out
                </button>
            </div>
        </div>
    )
}

export default UserProfile;
