import {Link} from 'react-router-dom'
import './Navbar.css'

function Navbar() {
    const token = localStorage.getItem('token');

    return(
        <nav className="navbar">
            <Link to='/' className='navbar-logo'>MatchaPassport</Link>

            <div className="nav-links">
                {token ? (
                    <>
                        <Link to="/">Spots</Link>
                        <Link to='/passport'>Passport</Link>
                        <Link to='/profile/:id'>Profile</Link>
                    </>
                ) : (
                    <>
                        <Link to='/login' className='nav-btn'>Login</Link>
                        <Link to='/register' className='nav-btn'>Register</Link>
                    </>
                )}
            </div>
        </nav>
    )
}

export default Navbar;