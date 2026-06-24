import {useState, useEffect } from 'react'
import {useNavigate, useParams, Link} from 'react-router-dom'
import '../styles/UserProfile.css'
import Navbar from '../components/Navbar.jsx'
import {getUserById, editUser, deleteUser} from '../services/apiService'

function UserProfile() {
    const [user, setUser] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState('');
    const [showForm, setShowForm] = useState(false)
    const [form, setForm] = useState('')

    const navigate = useNavigate();

    // Reads the user's ID from the JWT token stored in localStorage.
    // The token is base64url encoded — atob() decodes it, JSON.parse() turns it into an object.
    const getIdFromToken = () => {
        try {
            const token = localStorage.getItem('token');
            if (!token) return null;
            return JSON.parse(atob(token.split('.')[1])).id;
        } catch { return null; }
    };
    const id = getIdFromToken();


    useEffect(() => {

        if (!id) {
            navigate('/'); // no token → not logged in → redirect
            return;
        }
        // fetch the user profile
        getUserById(id)
            .then(data => {
                setUser(data);
                setIsLoading(false);
            })
            .catch(err => {
                setError(err.message);
                setIsLoading(false);
                // 401 = token expired/invalid, 403 = forbidden → redirect to login
                if (err.status === 401 || err.status === 403) navigate('/login');
            });
    }, [id]);

    const handleEditForm = () => {
        setForm({
            username: user.username,
            email: user.email
        })
        setShowForm(true);
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        setError('')
        editUser(id, form)
            .then(() => {
                setUser(form)
                setShowForm(false)
            })
            .catch(error => setError(error.message))
    }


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
        <>
            <Navbar/>
            <div className='profile-page'>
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

                <div className='edit-form'>
                    {showForm && (
                        <form onSubmit={handleSubmit} className="edit-form">

                            <div className="form-group">
                                <label className="form-label" htmlFor='username'>Username</label>
                                <input
                                    className="form-input"
                                    type='text'
                                    id='username'
                                    name="username"
                                    value={form.username}
                                    // using sp;read operator to keep the other field unchanged
                                    // copy all of the existing properties into a new object
                                    // copy everything - override one
                                    onChange={(e) => setForm({...form, username: e.target.value})}
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label className="form-label" htmlFor='email'>Email</label>
                                <input
                                    className="form-input"
                                    type="email"
                                    id='email'
                                    name="email"
                                    value={form.email}
                                    onChange={(e) => setForm({...form, email: e.target.value})}
                                    required
                                />
                            </div>

                            <div className="edit-actions">
                                <button
                                    type="submit"
                                    className="btn-primary"
                                >
                                    {isLoading ? 'Saving...' : 'Save Changes'}
                                </button>
                                <button
                                    type="button"
                                    className="btn-secondary"
                                    onClick={() => setShowForm(false)} // go back without saving
                                >
                                    Cancel
                                </button>
                            </div>
                        </form>
                    )}
                </div>

                <div className="profile-actions">
                    <button className="btn-edit"  onClick={handleEditForm}>
                        Edit Profile
                    </button>

                    <button className="btn-logout" onClick={handleLogout}>
                        Log Out
                    </button>
                </div>
            </div>
        </>
    )
}

export default UserProfile;
