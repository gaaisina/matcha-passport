import './Stamp.css'

function Stamp({stamp}) {
    return (
        <div className="stamp-card">
            <h2>{stamp.name}</h2>
            <h3>{stamp.city}</h3>
            <p>{new Date(stamp.visited_on).toLocaleDateString()}</p>
        </div>
    )
}

export default Stamp;