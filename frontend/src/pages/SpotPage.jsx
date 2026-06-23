import {useState, useEffect } from 'react'
import {useNavigate, useParams, Link} from 'react-router-dom'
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
        <>
            <Navbar/>
            <div className='spot-page-container'>
                <Link to='/' className='back-link'>← Back to spots</Link>
                {/*<Link to='/' className='back-link'>← Back to spots</Link>*/}
                <div className='spot-info'>

                    <h1>{spot.name}</h1>
                    <p>Location: {spot.city}</p>
                    <p>Instagram: {spot.instagram}</p>

                    <div className='review-section'>
                        <h2>Reviews</h2>
                        <ul>
                            {/*{reviews.map(review => (*/}
                            {/*    <li key={review.id}>*/}
                            {/*        <p>{review.text}</p>*/}
                            {/*        <p>{review.rating}/5</p>*/}
                            {/*        <p>{new Date(review.created_at).toLocaleDateString()}</p>*/}
                            {/*    </li>*/}
                            {/*))}*/}
                            {reviews.map(review => (
                                <li key={review.id} className="review-card">
                                    <div className="review-header">
                                        <span className="review-rating">Rating: {review.rating}/5</span>
                                        <span className="review-date">{new Date(review.created_at).toLocaleDateString()}</span>
                                    </div>
                                    <p className="review-text">{review.text}</p>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </>
    )
}

export default SpotPage;