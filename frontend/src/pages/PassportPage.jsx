import { useState, useEffect } from 'react'
import {useNavigate, useParams, Link} from 'react-router-dom'
import '../styles/PassportPage.css'
import Navbar from '../components/Navbar.jsx'
import Stamp from '../components/Stamp.jsx'
import { getStamps } from '../services/apiService'

function PassportPage() {
    const [stamp, setStamp] = useState(null);
    const [stamps, setStamps] = useState([])
    const [isLoading, setIsLoading] = useState(true)
    const [error, setError] = useState('');

    const navigate = useNavigate();

    const token = localStorage.getItem('token');

    useEffect(() => {
        getStamps()
            .then(data => {
                setStamps(data)
                setIsLoading(false)
            })
            .catch(error => {
                setError(error.message)
                setIsLoading(false)
            })
    }, [])
    return (
        <>
            <Navbar/>
            <main className='passport-page'>

                <div className='passport-header'>
                    <h1>Your Stamps</h1>
                </div>

                <div className='stamps-grid'>
                    {/*mapping the spot*/}
                    {stamps.map(stamp => (
                        // key - doesnt get passed to teh component,
                        // we need to pass the data separately  in a separate prop
                        <Stamp key={stamp.id} stamp={stamp}/>
                    ))}
                </div>
            </main>
        </>
    )
}

export default PassportPage;