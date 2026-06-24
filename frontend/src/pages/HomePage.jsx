
import {useState, useEffect} from 'react'
import {useNavigate, Link} from 'react-router-dom'
import '../styles/HomePage.css'
import Navbar from '../components/Navbar'
import SpotCard from '../components/SpotCard'
import { getSpots } from '../services/apiService'




function HomePage() {
    const[spots, setSpots] = useState([]);
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(true);
    // const navigate = useNavigate();

    const token = localStorage.getItem('token');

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
                    {token && (
                        <button><Link to='/add-spot'>Add a spot</Link></button>
                    )}
                </div>

                <div className='spots-grid'>
                    {/*mapping the spot*/}
                    {spots.map(spot => (
                        // a spot card wrapped in a link, the key is in link,
                        // because react needs it to be on the outermost element
                        <Link to={`/spots/${spot.id}`} key={spot.id}>
                            <SpotCard spot={spot}/>
                        </Link>
                    ))}
                </div>
            </div>
        </>

    )
}

export default HomePage;