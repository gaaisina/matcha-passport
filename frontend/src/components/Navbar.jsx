import {Link} from 'react-router-dom'
import './Navbar.css'

function Navbar() {
    return(
        <nav className="navbar">
            <h2><Link to='/'>MatchaPassport</Link></h2>

            <div className="nav-links">
                <Link to="/">Spots</Link>
                <Link to='/passport'>Passport</Link>
                <Link to='/profile'>Profile</Link>

            </div>
        </nav>
    )
}

export default Navbar;