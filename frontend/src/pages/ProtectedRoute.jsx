import {Navigate} from 'react-router-dom'

// A wrapper component that guards routes requiring login.
// Instead of adding a token check inside every single page,
// we wrap protected pages with this in App.jsx and the check
// happens in one place.

function ProtectedRoute({children}) {
    const token = localStorage.getItem('token');
    if (!token) {
        // No token → user is not logged in → send them to the login page.
        // `replace` swaps the current history entry instead of pushing a new one.
        // This means if they click the browser Back button after being redirected,
        // they go to the page BEFORE the protected route, not back to it (which
        // would just redirect them to login again in a confusing loop).
        return <Navigate to="/login" replace/>;
    }
    return children;
}

export default ProtectedRoute;