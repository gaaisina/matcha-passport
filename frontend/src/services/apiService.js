const API_URL = `${import.meta.env.VITE_API_URL}`;
console.log('API_URL is:', API_URL);
// fetching the token form backend
function getAuthToken() {
    return localStorage.getItem('token')
}

// if the response is not okay send an error, else send back a json of the response
const handleResponse = async(response) => {
    if(!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.message || 'API request failed')
    }
    return response.json()
}


// ── AUTH ──────────────────────────────────────────────────────

// POST /login → { token: "eyJhbGci..." }
// Sends email + password, gets back a JWT token
export const login = async(email, password) => {
   const response = await fetch(`${API_URL}/login`, {
       method: "POST",
       headers: {
           'Content-Type': 'application/json',
       },
       body: JSON.stringify({email, password}),
   })
    return handleResponse(response)
}

// ── USERS ─────────────────────────────────────────────────────

// POST /users — create a new user account (public, no token needed)
export const register = async(username, email, password) => {
    const response = await fetch (`${API_URL}/users`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({username, email, password}),
    })
    return handleResponse(response);
}
// GET /users/:id — get one user by ID (requires login)
export const getUserById = async(id) => {
    const response = await fetch(`${API_URL}/users/${id}`, {
        method: 'GET',
        headers: { 'Authorization': `Bearer ${getAuthToken()}` }
    });
    return handleResponse(response);
}
// PATCH /users/:id — update name/username/email (requires login, must be self or admin)
export const editUser = async(id, data) => {
    const response = await fetch(`${API_URL}/users/${id}`, {
        method: 'PATCH',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${getAuthToken()}`
        },
        body: JSON.stringify(data)
    });
    return handleResponse(response);
}

// DELETE /users/:id - delete account
export const deleteUser = async(id) => {
    const response = await fetch(`${API_URL}/users/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${getAuthToken()}` },
    });
    return handleResponse(response);
}

// ── SPOTS ─────────────────────────────────────────────────────
// GET /spots — get all spots, doenst require login
export const getSpots = async() => {
    const response = await fetch(`${API_URL}/spots`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json'},
    });
    return handleResponse(response);
}
// GET /spots/:id — get one spot by ID
export const getSpotById = async(id) => {
    const response = await fetch(`${API_URL}/spots/${id}`, {
        method: 'GET',
        headers: { 'Authorization': `Bearer ${getAuthToken()}` },
    });
    return handleResponse(response);
}
// POST /spots — add a spot (requires login)
export const addSpot = async(form) => {
    const response = await fetch(`${API_URL}/spots`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json' ,
            'Authorization': `Bearer ${getAuthToken()}`},
        body: JSON.stringify(form),
    });
    return handleResponse(response);
}

// PATCH /spots/:id — edit the spot (requires login)
export const editSpot = async(id, form) => {
    const response = await fetch(`${API_URL}/spots/${id}`, {
        method: 'PATCH',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${getAuthToken()}`
        },
        body: JSON.stringify(form)
    });
    return handleResponse(response);
}
// DELETE /spots/:id — delete spot (requires login)
export const deleteSpot = async(id) => {
    const response = await fetch(`${API_URL}/spots/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${getAuthToken()}` },
    });
    return handleResponse(response);
}


// ── REVIEWS ─────────────────────────────────────────────────────
// GET /spots/:spotId/reviews — see all reviews
export const getReviews = async(spotId) => {
    const response = await fetch(`${API_URL}/spots/${spotId}/reviews`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' },
    });
    return handleResponse(response);
}
// ADD /spots/:spotId/reviews — add a review (requires login)
export const addReview = async(spotId, data) => {
    const response = await fetch(`${API_URL}/spots/${spotId}/reviews`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${getAuthToken()}` },
        body: JSON.stringify(data)
    });
    return handleResponse(response);
}

// ── STAMPS(passport) ─────────────────────────────────────────────────────
// GET /passport — get all the stamps (requires login)
export const getStamps = async() => {
    const response = await fetch(`${API_URL}/passport`, {
        method: 'GET',
        headers: { 'Authorization': `Bearer ${getAuthToken()}` },
    });
    return handleResponse(response);
}
// POST /passport — add a new stamp (requires login)
export const addStamp = async(data) => {
    const response = await fetch(`${API_URL}/passport`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${getAuthToken()}`
        },
        body: JSON.stringify(data)
    });
    return handleResponse(response);
}
// DELETE /passport — delete the stamp (requires login)
export const deleteStamp = async(id) => {
    const response = await fetch(`${API_URL}/passport/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${getAuthToken()}` },
    });
    return handleResponse(response);
}

