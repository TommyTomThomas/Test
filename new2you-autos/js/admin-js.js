// Admin Panel JavaScript

// Default admin credentials (CHANGE THESE!)
const ADMIN_USERNAME = 'admin';
const ADMIN_PASSWORD = 'new2you2024';

// Check if user is logged in
function checkAuth() {
    const isLoggedIn = sessionStorage.getItem('admin_logged_in');
    if (isLoggedIn === 'true') {
        showAdminPanel();
    }
}

// Handle login
function handleLogin(e) {
    e.preventDefault();
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    
    if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
        sessionStorage.setItem('admin_logged_in', 'true');
        showAdminPanel();
    } else {
        alert('Invalid username or password!');
    }
}

// Show admin panel
function showAdminPanel() {
    document.getElementById('login-screen').style.display = 'none';
    document.getElementById('admin-panel').style.display = 'block';
    displayAdminInventory();
}

// Logout
function logout() {
    sessionStorage.removeItem('admin_logged_in');
    location.reload();
}

// Show/hide add car form
function showAddCarForm() {
    document.getElementById('add-car-form').style.display = 'block';
}

function hideAddCarForm() {
    document.getElementById('add-car-form').style.display = 'none';
    document.querySelector('#add-car-form form').reset();
}

// Add new car
function addCar(e) {
    e.preventDefault();
    
    const newCar = {
        id: Date.now(),
        name: document.getElementById('car-name').value,
        price: document.getElementById('car-price').value,
        mileage: document.getElementById('car-mileage').value,
        transmission: document.getElementById('car-transmission').value,
        color: document.getElementById('car-color').value,
        image: document.getElementById('car-image').value
    };
    
    cars.push(newCar);
    saveCars();
    displayAdminInventory();
    hideAddCarForm();
    alert('Vehicle added successfully!');
}

// Delete car
function deleteCar(id) {
    if (confirm('Are you sure you want to delete this vehicle?')) {
        cars = cars.filter(car => car.id !== id);
        saveCars();
        displayAdminInventory();
        alert('Vehicle deleted successfully!');
    }
}

// Display inventory in admin panel
function displayAdminInventory() {
    const grid = document.getElementById('admin-inventory-grid');
    if (!grid) return;
    
    const currentCars = loadCars();
    
    if (currentCars.length === 0) {
        grid.innerHTML = '<p style="text-align: center; grid-column: 1/-1;">No vehicles in inventory. Add one above!</p>';
        return;
    }
    
    grid.innerHTML = currentCars.map(car => `
        <div class="car-card car-card-admin">
            <button class="delete-btn" onclick="deleteCar(${car.id})">
                <i class="fas fa-trash"></i> Delete
            </button>
            <div class="car-image">
                ${car.image ? `<img src="${car.image}" alt="${car.name}">` : '🚗'}
            </div>
            <div class="car-details">
                <h3>${car.name}</h3>
                <p class="car-specs">${car.mileage} miles • ${car.transmission} • ${car.color}</p>
                <p class="car-price">$${car.price}</p>
            </div>
        </div>
    `).join('');
}

// Initialize admin panel
document.addEventListener('DOMContentLoaded', function() {
    checkAuth();
});