
import {useState, useEffect} from 'react'
import {useNavigate} from 'react-router-dom'
import '../styles/HomePage.css'
import Navbar from '../components/Navbar'
import SpotCard from '../components/SpotCard'
import { getSpots } from '../services/apiService'




function HomePage() {
    const[spots, setSpots] = useState([]);
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(true);
    // const [isLoggedIn, setIsLoggedIn] = useState(false);
    // const navigate = useNavigate();

    useEffect(() => {
        getSpots()
            .then(data => {
                setSpots(data);
                console.log(data)
                setIsLoading(false);
            })
            .catch(error => {
                setError(error.message)
                setIsLoading(false)
            })
    }, [])

    if (isLoading) return <><Navbar /><div className="spots-content">Loading spots...</div></>;
    if (error)     return <><Navbar /><div className="spots-content" style={{ color: 'red' }}>{error}</div></>;
    return (
        <>
            <Navbar/>
            <div className='home-page'>

                <div className='home-header'>
                    <h1>Discover the Spots</h1>
                    <button>Add a spot</button>
                </div>

                <div className='spots-grid'>
                    {spots.map(spot => (
                        <SpotCard key={spot.id} spot={spot}/>
                    ))}
                </div>
            </div>
        </>

    )
}

export default HomePage;