function SpotCard({ spot }) {
    return (
        <div className="spot-card">
            <h2>{spot.name}</h2>
            <p>{spot.city}</p>
            <p>{spot.instagram}</p>
        </div>
    );
}

export default SpotCard;