import {useState, useEffect } from 'react'
import {useNavigate, useParams, Link} from 'react-router-dom'
import '../styles/SpotPage.css'
import Navbar from '../components/Navbar.jsx'
import { getSpotById, deleteSpot, getReviews, addReview, addStamp} from '../services/apiService'

function SpotPage() {
    const [spot, setSpot] = useState(null) // null because the object shouldnt exist until the fetch returns
    const [reviews, setReviews] = useState([]) // will use .map later
    const [reviewText, setReviewText] = useState('');
    const [reviewRating, setReviewRating] = useState('');
    const [showForm, setShowForm] = useState(false);
    const [stampMessage, setStampMessage] = useState('');
    const [errorMessage, setErrorMessage] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(true)

    const navigate = useNavigate();

    const { id } = useParams();

    const token = localStorage.getItem('token');


    const getIdFromToken = () => {
        try {
            const token = localStorage.getItem('token');
            if (!token) return null;
            return JSON.parse(atob(token.split('.')[1])).id;
        } catch { return null; }
    };
    const loggedInUserId = getIdFromToken();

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
        },[id])
    // add review logic:
    // post the review, get teh updated list, then show it
    const handleAddReview = (e) => {
        e.preventDefault();
        setError('');
        // id - spot id, form params
        // sending back an object with the data (look in the datbase)
        addReview(id, {text: reviewText, rating: reviewRating})
            // bget abck the fresh array from backend
            .then(() => getReviews(id))
            .then(data => {
                setReviews(data)
                setReviewText('')
                setReviewRating('5');
                setShowForm(false);
            })
            .catch(error => setError(error.message))
    }

    const handleStamp = () => {
        setError('')
        addStamp({spot_id: id})
            .then(() => setStampMessage('Added to your passport!'))
            .catch(() => {
                setErrorMessage("You've already stamped this spot")
            })
    }
    const handleDeleteSpot = () => {
        if(!window.confirm('Are you sure you want to delete this spot?')) return;
        deleteSpot(id)
            .then(()=> navigate('/'))
            .catch(error => setError(error.message))
    }

    if (isLoading) return <div className="page-state">Loading...</div>;
    if (error) return <div className="page-state error">{error}</div>;

    return(
        <>
            <Navbar/>
            <main className='spot-page-container'>
                <Link to='/' className='back-link'>← Back to spots</Link>
                <div className='spot-info'>

                    <h1>{spot.name}</h1>
                    <p>Location: {spot.city}</p>
                    <p>Instagram: {spot.instagram}</p>
                    <div className='owner-actions'>
                        {token && (
                            <>
                                <button className='stamp-btn' onClick={handleStamp}>I've been here</button>
                                {stampMessage && (<p role='status'>{stampMessage}</p>)}
                                {errorMessage && (<p role='status'>{errorMessage}</p>)}
                            </>
                        )}

                        {token && loggedInUserId === spot.created_by && (
                                <button className='delete-btn' onClick={handleDeleteSpot}>Delete Spot</button>
                        )}
                    </div>

                    <div className='review-section'>
                        <div className='review-section-header'>
                            <h2>Reviews</h2>
                            {token && (
                                <button onClick={() => setShowForm(!showForm)} aria-expanded={showForm}>Add review</button>
                            )}
                        </div>

                        <div className='review-form'>

                            {showForm && (
                                <form onSubmit={handleAddReview}>
                                    <div>
                                        <label htmlFor='reviewText'>Add text:</label>
                                        <textarea
                                            type='text'
                                            id='reviewText'
                                            value={reviewText}
                                            // when the user types, update what they see
                                            onChange={(e) => setReviewText(e.target.value)}
                                        />
                                    </div>

                                    <div>
                                        <label htmlFor='reviewRating'>Rate:</label>
                                        <select
                                            id='reviewRating'
                                            value={reviewRating}
                                            onChange={(e) => setReviewRating(e.target.value)}
                                            required
                                        >
                                            <option value=''>Select rating</option>
                                            <option value='1'>1</option>
                                            <option value='2'>2</option>
                                            <option value='3'>3</option>
                                            <option value='4'>4</option>
                                            <option value='5'>5</option>
                                        </select>
                                    </div>

                                    <button type="submit">Submit</button>
                                </form>
                            )}
                        </div>

                        <ul>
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
            </main>
        </>
    )
}

export default SpotPage;