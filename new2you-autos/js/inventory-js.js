// Inventory page JavaScript

function displayInventory() {
    const grid = document.getElementById('inventory-grid');
    if (!grid) return;
    
    const cars = loadCars();
    
    if (cars.length === 0) {
        grid.innerHTML = '<p style="text-align: center; grid-column: 1/-1;">No vehicles currently in inventory.</p>';
        return;
    }
    
    grid.innerHTML = cars.map(car => `
        <div class="car-card">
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

// Load inventory on page load
document.addEventListener('DOMContentLoaded', displayInventory);