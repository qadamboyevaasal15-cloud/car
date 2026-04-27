const cars = [
    { id: 1, name: "Toyota Camry", type: "sedan", price: 45000000, year: 2024, engine: "2.5L", transmission: "Avtomat", image: "🚗" },
    { id: 2, name: "Honda Accord", type: "sedan", price: 42000000, year: 2024, engine: "1.5T", transmission: "CVT", image: "🚙" },
    { id: 3, name: "Toyota RAV4", type: "suv", price: 55000000, year: 2024, engine: "2.5L", transmission: "Avtomat", image: "🚙" },
    { id: 4, name: "Tesla Model 3", type: "electric", price: 65000000, year: 2024, engine: "Elektr", transmission: "Avtomat", image: "⚡" },
    { id: 5, name: "BMW X5", type: "suv", price: 120000000, year: 2024, engine: "3.0L", transmission: "Avtomat", image: "🚙" },
    { id: 6, name: "Hyundai Tucson", type: "suv", price: 38000000, year: 2024, engine: "2.0L", transmission: "Avtomat", image: "🚗" },
    { id: 7, name: "Mercedes C-Class", type: "sedan", price: 85000000, year: 2024, engine: "2.0T", transmission: "Avtomat", image: "🚗" },
    { id: 8, name: "Tesla Model Y", type: "electric", price: 75000000, year: 2024, engine: "Elektr", transmission: "Avtomat", image: "⚡" }
];

let currentFilter = 'all';

function renderCars(filter = 'all') {
    const grid = document.getElementById('carGrid');
    const filtered = filter === 'all' ? cars : cars.filter(c => c.type === filter);
    
    grid.innerHTML = filtered.map(car => `
        <div class="car-card" data-type="${car.type}">
            <div class="car-image">${car.image}</div>
            <div class="car-info">
                <h3>${car.name}</h3>
                <div class="car-type">${car.type} | ${car.year}</div>
                <div class="car-price">${car.price.toLocaleString()} so'm <span>/ ${car.year}</span></div>
                <div class="car-specs">
                    <span><i class="fas fa-cog"></i> ${car.transmission}</span>
                    <span><i class="fas fa-tachometer-alt"></i> ${car.engine}</span>
                </div>
                <button class="btn-buy" onclick="buyCar(${car.id})">Sotib olish</button>
            </div>
        </div>
    `).join('');
}

function buyCar(id) {
    const car = cars.find(c => c.id === id);
    alert(`${car.name} - ${car.price.toLocaleString()} so'm\n\nBiz bilan bog'lanish uchun pastdagi formani to'ldiring!`);
    document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
}

document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        this.classList.add('active');
        currentFilter = this.dataset.filter;
        renderCars(currentFilter);
    });
});

document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const inputs = this.querySelectorAll('input');
    const textarea = this.querySelector('textarea');
    const name = inputs[0].value;
    const phone = inputs[1].value;
    const message = textarea.value;
    
    if (name && phone && message) {
        alert(`Rahmat, ${name}! Sizning xabaringiz qabul qilindi. Tez orada biz sizga bog'lanamiz: ${phone}`);
        this.reset();
    }
});

document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', function(e) {
        document.querySelectorAll('.nav-links a').forEach(l => l.classList.remove('active'));
        this.classList.add('active');
    });
});

renderCars();