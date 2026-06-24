import'./SpotCard.css'

function SpotCard({ spot }) {
    return (
        <div className="spot-card">
            <h2>{spot.name}</h2>
            <p>Location: {spot.city}</p>
            <p>Instagram: {spot.instagram}</p>
        </div>
    );
}

export default SpotCard;