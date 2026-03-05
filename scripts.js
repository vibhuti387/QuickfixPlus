// scripts.js
// Reusable Components

// Navbar
function loadNavbar() {
    const navbar = document.getElementById('navbar');
    if (navbar) {
        navbar.innerHTML = `
            <div class="navbar">
                <ul>
                    <li><a href="index.html">Home</a></li>
                    <li><a href="services.html">Services</a></li>
                    <li><a href="login.html">Login</a></li>
                    <li><a href="signup.html">Signup</a></li>
                </ul>
            </div>
        `;
    }
}

// Footer
function loadFooter() {
    const footer = document.getElementById('footer');
    if (footer) {
        footer.innerHTML = `
            <div class="footer">
                <p>&copy; 2025 QuickFix+. All rights reserved.</p>
            </div>
        `;
    }
}

// Service Card (example usage in JS rendering)
function createServiceCard(service) {
    return `
        <div class="service-card">
            <img src="${service.img}" alt="${service.name}">
            <h3>${service.name}</h3>
        </div>
    `;
}

// Worker Card
function createWorkerCard(worker) {
    return `
        <div class="worker-card">
            <img src="${worker.img}" alt="${worker.name}">
            <h4>${worker.name}</h4>
            <p>Rating: <span class="star-rating">${'★'.repeat(worker.rating)}</span></p>
            <p>Price: $${worker.price}/hr</p>
            <p>Distance: ${worker.distance}km</p>
        </div>
    `;
}

// Modal
function showModal(type) {
    const modal = document.getElementById('modal');
    let content = '';
    if (type === 'edit-profile') {
        content = `
            <div class="modal-content">
                <h3>Edit Profile</h3>
                <form>
                    <input type="text" placeholder="Name">
                    <input type="email" placeholder="Email">
                    <button type="submit">Save</button>
                </form>
                <button onclick="closeModal()">Close</button>
            </div>
        `;
    }
    modal.innerHTML = content;
    modal.style.display = 'flex';
}

function closeModal() {
    document.getElementById('modal').style.display = 'none';
}

// Notification Toast
function showToast(message) {
    let toast = document.querySelector('.toast');
    if (!toast) {
        toast = document.createElement('div');
        toast.classList.add('toast');
        document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.style.display = 'block';
    setTimeout(() => { toast.style.display = 'none'; }, 3000);
}

// Step Progress Tracker
function loadStepTracker(steps = ['Search', 'Book', 'Confirm', 'Done']) {
    const tracker = document.getElementById('step-tracker');
    if (tracker) {
        let html = '';
        steps.forEach((step, index) => {
            html += `<div class="step-dot ${index === 0 ? 'active' : ''}"></div>`;
        });
        tracker.innerHTML = html;
    }
}

// Star Rating System (static for now)
function renderStarRating(rating, elementId) {
    const el = document.getElementById(elementId);
    if (el) {
        el.innerHTML = '★'.repeat(rating) + '☆'.repeat(5 - rating);
    }
}

// Features

// Show/Hide Password
function setupShowHidePassword() {
    document.querySelectorAll('.show-hide').forEach(btn => {
        btn.addEventListener('click', () => {
            const input = btn.previousElementSibling;
            input.type = input.type === 'password' ? 'text' : 'password';
            btn.textContent = btn.textContent === 'Show' ? 'Hide' : 'Show';
        });
    });
}

// Tabs for Signup
function setupTabs() {
    document.querySelectorAll('.tab').forEach(tab => {
        tab.addEventListener('click', () => {
            document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
            document.getElementById(`${tab.dataset.tab}-signup-form`).classList.add('active');
        });
    });
}

// Form Validation
function setupFormValidation() {
    document.querySelectorAll('form').forEach(form => {
        form.addEventListener('submit', (e) => {
            let valid = true;
            form.querySelectorAll('input[required]').forEach(input => {
                if (!input.value) valid = false;
            });
            if (!valid) {
                e.preventDefault();
                showToast('Please fill all fields');
            }
        });
    });
}

// LocalStorage Login Simulation
function setupLoginForms() {
    const userForm = document.getElementById('user-login-form');
    const workerForm = document.getElementById('worker-login-form');
    
    if (userForm) {
        userForm.addEventListener('submit', (e) => {
            e.preventDefault();
            localStorage.setItem('role', 'user');
            window.location.href = 'user-dashboard.html';
        });
    }
    
    if (workerForm) {
        workerForm.addEventListener('submit', (e) => {
            e.preventDefault();
            localStorage.setItem('role', 'worker');
            window.location.href = 'worker-dashboard.html';
        });
    }
}

function checkLogin(requiredRole) {
    const role = localStorage.getItem('role');
    if (role !== requiredRole) {
        window.location.href = 'login.html';
    }
}

function logout() {
    localStorage.removeItem('role');
    window.location.href = 'index.html';
}

// Dashboard Data Loading
async function loadUserDashboardData() {
    try {
        const response = await fetch('data/users.json');
        const data = await response.json();
        document.getElementById('upcoming-bookings').innerHTML = '<h3>Upcoming Bookings</h3>' + data.upcoming.map(b => `<p>${b.service} on ${b.date}</p>`).join('');
        document.getElementById('booking-history').innerHTML = '<h3>Booking History</h3>' + data.history.map(b => `<p>${b.service} on ${b.date}</p>`).join('');
        renderStarRating(data.rating, 'rating-review');
    } catch (error) {
        console.error('Error loading user data:', error);
    }
}

async function loadWorkerDashboardData() {
    try {
        const response = await fetch('data/workers.json');
        const data = await response.json();
        const jobs = document.getElementById('new-job-alerts');
        jobs.innerHTML = '<h3>New Job Alerts</h3>';
        data.jobs.forEach(job => {
            const card = document.createElement('div');
            card.classList.add('service-card');
            card.innerHTML = `<p>${job.service} - ${job.user}</p>
                              <button onclick="acceptJob('${job.id}')">Accept</button>
                              <button onclick="rejectJob('${job.id}')">Reject</button>`;
            jobs.appendChild(card);
        });
        document.getElementById('earnings-overview').innerHTML = `<h3>Earnings: $${data.earnings}</h3>`;
        renderStarRating(data.rating, 'worker-rating');
    } catch (error) {
        console.error('Error loading worker data:', error);
    }
}

// Testimonials Slider
async function loadTestimonials() {
    try {
        const response = await fetch('data/testimonials.json');
        const data = await response.json();
        const slider = document.getElementById('testimonial-slider');
        data.forEach((t, index) => {
            const slide = document.createElement('div');
            slide.classList.add('slide');
            slide.style.opacity = index === 0 ? 1 : 0;
            slide.innerHTML = `<p>"${t.text}" - ${t.user}</p>`;
            slider.appendChild(slide);
        });
        let current = 0;
        setInterval(() => {
            const slides = slider.querySelectorAll('.slide');
            slides[current].style.opacity = 0;
            current = (current + 1) % slides.length;
            slides[current].style.opacity = 1;
        }, 5000);
    } catch (error) {
        console.error('Error loading testimonials:', error);
    }
}

// Services Page
async function loadServicesData() {
    try {
        const response = await fetch('data/services.json');
        const data = await response.json();
        const listings = document.getElementById('worker-listings');
        function render() {
            listings.innerHTML = data.workers.map(createWorkerCard).join('');
        }
        render();
        
        // Filters
        document.getElementById('price-filter').addEventListener('change', (e) => filterWorkers(data.workers, e.target.value, 'price'));
        document.getElementById('rating-filter').addEventListener('change', (e) => filterWorkers(data.workers, e.target.value, 'rating'));
        document.getElementById('distance-filter').addEventListener('change', (e) => filterWorkers(data.workers, e.target.value, 'distance'));
        
        function filterWorkers(workers, value, type) {
            let filtered = workers;
            if (type === 'price') {
                if (value === 'low') filtered = filtered.sort((a,b) => a.price - b.price);
                if (value === 'high') filtered = filtered.sort((a,b) => b.price - a.price);
            }
            if (type === 'rating') filtered = filtered.filter(w => w.rating >= parseInt(value));
            if (type === 'distance') filtered = filtered.filter(w => w.distance <= parseInt(value));
            listings.innerHTML = filtered.map(createWorkerCard).join('');
        }
    } catch (error) {
        console.error('Error loading services:', error);
    }
}

// Booking Page Features
function setupDateTimePicker() {
    // Basic JS validation for date/time (no polyfill needed for modern browsers)
    const date = document.getElementById('date-picker');
    const time = document.getElementById('time-picker');
    date.min = new Date().toISOString().split('T')[0];
}

function setupPriceEstimator() {
    // Mock calculation
    const estimator = document.getElementById('price-estimator');
    estimator.textContent = `Estimated Price: $${Math.floor(Math.random() * 100 + 50)}`;
}

function confirmBooking() {
    showToast('Booking Confirmed!');
}

function mockAISuggestion() {
    const ai = document.getElementById('ai-suggestion');
    ai.textContent = 'AI Suggestion: Best match - Jane Smith (Mock)';
}