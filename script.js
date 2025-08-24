let allReviews = [];
let currentPage = 0;
let reviewsPerPage = 4;
let googleApiKey = null;
let googlePlaceId = null;
let reviewsBox = null;
let backButton = null;
let forwardButton = null;
let pageDots = null;

document.addEventListener('DOMContentLoaded', () => {
    startCarousel();
});

// Initialize the carousel
function startCarousel() {
    reviewsBox = document.getElementById('reviewsContainer');
    backButton = document.getElementById('prevBtn');
    forwardButton = document.getElementById('nextBtn');
    pageDots = document.getElementById('paginationDots');
    reviewsPerPage = getReviewsPerPage();

    //this is to setup listeners for the buttons left and right and the dots and form
    addButtonListeners();
    addFormListeners();
    handleScreenSize();
}

function addButtonListeners() {
    backButton.addEventListener('click', goBack);
    forwardButton.addEventListener('click', goForward);
    window.addEventListener('resize', handleScreenSize);
}

function addFormListeners() {
    const apiKeyInput = document.getElementById('apiKey');
    const placeIdInput = document.getElementById('placeId');
    const loadButton = document.getElementById('loadReviewsBtn');

    loadButton.addEventListener('click', () => {
        const apiKey = apiKeyInput.value.trim();
        const placeId = placeIdInput.value.trim();

        if (!apiKey) {
            alert('Please enter your Google Places API key.');
            return;
        }
        if (!placeId) {
            alert('Please enter a Place ID.');
            return;
        }

        googlePlaceId = placeId;
        googleApiKey = apiKey;
        fetchReviews();
    });
}

//As per the in the documentation, we need to show 2 reviews on mobile and 4 on desktop
function getReviewsPerPage() {
    if (window.innerWidth <= 768) {
        return 2;  // 2 for mobile n to show on top and bottom
    } else {
        return 4; // 4 on desktop but in a row
    }
}

// Handle when user resizes their browser
function handleScreenSize() {
    const newReviewsPerPage = getReviewsPerPage();

    // Only update if the number of reviews per page changed
    if (newReviewsPerPage !== reviewsPerPage) {
        reviewsPerPage = newReviewsPerPage;
        currentPage = 0; // Go back to first page
        showReviews();
        updateDots();
        updateButtons();
    }
}

// Get reviews from Google Places API
async function fetchReviews() {
    reviewsBox.innerHTML = '<div class="loading">Loading reviews...</div>';

    try {
        const url = `server.php?place_id=${googlePlaceId}&key=${googleApiKey}&fields=reviews,name,formatted_address`;
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error(`Server error! status: ${response.status}`);
        }

        const data = await response.json();

        //this check is added bcz some places have no reviews
        if (!data.result.reviews || data.result.reviews.length === 0) {
            throw new Error(`No reviews found for this place. Try a different Place ID.`);
        }

        allReviews = data.result.reviews.map(review => ({
            author_name: review.author_name,
            rating: review.rating,
            text: review.text,
            time: review.time,
            profile_photo_url: review.profile_photo_url
        }));

        showReviews();
        updateDots();
        updateButtons();
        showNavigation();

    } catch (error) {
        msg = (`Failed to load reviews: ${error.message}`);
        reviewsBox.innerHTML = `<div class="error">${msg}</div>`;
    }
}

function showReviews() {
    const startIndex = currentPage * reviewsPerPage;
    const endIndex = startIndex + reviewsPerPage;
    const reviewsToShow = allReviews.slice(startIndex, endIndex);
    reviewsBox.innerHTML = reviewsToShow.map(review => makeReviewCard(review)).join('');
}

function makeReviewCard(review) {
    const rating = review.rating || 5;
    const stars = '★'.repeat(rating);

    let avatarHtml = `<img src="${review.profile_photo_url}" alt="${review.author_name}" class="profile-photo">`;

    return `
        <div class="review-card">
            <div class="review-header">
                ${avatarHtml}
                <div class="reviewer-info">
                    <div class="reviewer-name">${review.author_name}</div>
                    <div class="review-rating">
                        <span class="star-icon">${stars}</span>
                        <span>${rating}.0</span>
                    </div>
                </div>
            </div>
            <div class="review-text">
                ${review.text.length <= 200 ? review.text : review.text.substring(0, 200) + '...'}
            </div>
        </div>
    `;
}



function updateDots() {
    const totalPages = Math.ceil(allReviews.length / reviewsPerPage);
    pageDots.innerHTML = '';   //clearing prev

    for (let i = 0; i < totalPages; i++) {
        const dot = document.createElement('div');
        dot.className = 'dot';
        dot.setAttribute('data-slide', i);

        //if this match it mean its current page
        if (i === currentPage) {
            dot.classList.add('active');
        }
        pageDots.appendChild(dot);
    }
}

// Enable/disable navigation buttons
function updateButtons() {
    const totalPages = Math.ceil(allReviews.length / reviewsPerPage);

    // Disable back button if we're on first page
    backButton.disabled = currentPage === 0;

    // Disable forward button if we're on last page
    forwardButton.disabled = currentPage >= totalPages - 1;
}

// Go to previous page
function goBack() {
    if (currentPage > 0) {
        currentPage--;
        showReviews();
        updateDots();
        updateButtons();
    }
}

// Go to next page
function goForward() {
    const totalPages = Math.ceil(allReviews.length / reviewsPerPage);
    if (currentPage < totalPages - 1) {
        currentPage++;
        showReviews();
        updateDots();
        updateButtons();
    }
}

// Show navigation controls
function showNavigation() {
    if (backButton) backButton.style.display = 'flex';
    if (forwardButton) forwardButton.style.display = 'flex';
    if (pageDots) pageDots.style.display = 'flex';
}

let autoPlayTimer;
function startAutoPlay() {
    autoPlayTimer = setInterval(() => {
        goForward();
    }, 3000);
}
function stopAutoPlay() {
    if (autoPlayTimer) {
        clearInterval(autoPlayTimer);
    }
}

//this event is to stop moving the carousel when user hovers on it
document.addEventListener('DOMContentLoaded', () => {
    const carousel = document.querySelector('.reviews-carousel');
    if (carousel) {
        carousel.addEventListener('mouseenter', stopAutoPlay);
        carousel.addEventListener('mouseleave', startAutoPlay);
    }
});

function usePlaceId(placeId) {
    document.getElementById("placeId").value = placeId;
}

