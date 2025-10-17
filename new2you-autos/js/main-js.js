// Main JavaScript file

// Sample car data - this will be managed through the admin panel
let cars = [
    {
        id: 1,
        name: "2019 Honda Accord",
        price: "18,995",
        mileage: "45,000",
        transmission: "Automatic",
        color: "Silver",
        image: ""
    },
    {
        id: 2,
        name: "2020 Toyota RAV4",
        price: "24,995",
        mileage: "32,000",
        transmission: "AWD",
        color: "Blue",
        image: ""
    },
    {
        id: 3,
        name: "2018 Ford F-150",
        price: "26,995",
        mileage: "58,000",
        transmission: "4WD",
        color: "Black",
        image: ""
    },
    {
        id: 4,
        name: "2021 Nissan Rogue",
        price: "22,495",
        mileage: "28,000",
        transmission: "FWD",
        color: "White",
        image: ""
    },
    {
        id: 5,
        name: "2017 Chevrolet Malibu",
        price: "14,995",
        mileage: "52,000",
        transmission: "Automatic",
        color: "Gray",
        image: ""
    },
    {
        id: 6,
        name: "2019 Jeep Cherokee",
        price: "21,995",
        mileage: "48,000",
        transmission: "4WD",
        color: "Red",
        image: ""
    }
];

// Load cars from localStorage if available
function loadCars() {
    const stored = localStorage.getItem('dealership_cars');
    if (stored) {
        cars = JSON.parse(stored);
    }
    return cars;
}

// Save cars to localStorage
function saveCars() {
    localStorage.setItem('dealership_cars', JSON.stringify(cars));
}

// Contact form submission
function handleContactSubmit(e) {
    e.preventDefault();
    alert('Thank you for your message! We will get back to you soon.');
    e.target.reset();
}

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    loadCars();
});