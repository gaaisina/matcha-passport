import {useState, useEffect } from 'react'
import {useNavigate, useParams} from 'react-router-dom'
import '../styles/SpotPage.css'
import Navbar from '../components/Navbar.jsx'
import { getSpotById, editSpot, deleteSpot, getReviews, addReview} from '../services/apiService'

function SpotPage() {
    const [spot, setSpot] = useState(null) // null because the object shouldnt exist until the fetch returns
    const [reviews, setReviews] = useState([]) // will use .map later
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(true)

    const { id } = useParams();

    useEffect(() => {
        getSpotById(id)
            .then(data => {
                setSpot(data)
                setIsLoading(false)
            })
            .catch(error => {
                setError(error.message)
                setIsLoading(false)
            })

        getReviews(id)
            .then(data => {
                setReviews(data)
                setIsLoading(false)
            })
            .catch(error => {
                setError(error.message)
                setIsLoading(false)
            })
        },[])

    if (isLoading) return <div>Loading...</div>;
    if (error) return <div>{error}</div>;

    return(
        <div className='spot-info'>
            <Navbar/>

            <h1>{spot.name}</h1>
            <p>Location: {spot.city}</p>
            <p>Instagram: {spot.instagram}</p>

            <div className='review-section'>
                <h2>Reviews</h2>
                <ul>
                    {reviews.map(review => (
                        <li key={review.id}>
                            <p>{review.text}</p>
                            <p>{review.rating}/5</p>
                            <p>{review.created_at}</p>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    )
}

export default SpotPage;