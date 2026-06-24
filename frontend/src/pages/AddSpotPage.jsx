import {useState} from 'react'
import {useNavigate, Link} from 'react-router-dom'
import '../styles/AddSpotPage.css'
import Navbar from '../components/Navbar.jsx'
import { addSpot } from '../services/apiService'

function AddSpotPage() {
    const [name, setName] = useState('');
    const [city, setCity] = useState('');
    const [instagram, setInstagram] = useState('');
    const [error, setError] = useState('');
    const [showForm, setShowForm] = useState(false)
    const navigate = useNavigate();

    const handleAddSpot = (e) => {
        e.preventDefault();
        setError('');
        // function that calls the addspot function
        // pas the 3 fields that the backend expects
        addSpot({name, city, instagram})
            // if the spot was added succesfully
            // navigate back to homepage and the spot willl be added automatically
            .then(() => {
                navigate('/')
            })
            .catch(error => setError(error.message));
    }
    return (
        <>
            <Navbar/>
            <div className='add-spot-section'>
                <Link to='/' className='back-link'>← Back to spots</Link>
                <div className="add-spot-card">
                    <h1>Add a spot</h1>
                    {error && <p style={{color: '#F2EDE3'}}>{error}</p>}
                    <form onSubmit={handleAddSpot}>
                        <div>
                            <label htmlFor='name'>Name:</label>
                            <input
                                type='text'
                                id='name'
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                required
                            />
                        </div>

                        <div>
                            <label htmlFor='city'>City:</label>
                            <input
                                type='text'
                                id='city'
                                value={city}
                                onChange={(e) => setCity(e.target.value)}
                                required
                            />
                        </div>

                        <div>
                            <label htmlFor='instagram'>Instagram:</label>
                            <input
                                type='text'
                                id='instagram'
                                value={instagram}
                                onChange={(e) => setInstagram(e.target.value)}
                                required
                            />
                        </div>
                        <button type="submit">Add</button>
                    </form>
                </div>
            </div>
        </>
    )
}

export default AddSpotPage;