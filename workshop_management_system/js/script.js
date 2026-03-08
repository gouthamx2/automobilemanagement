// Dummy data for simulation
const customers = [
    {
        vehicleNumber: 'KA01AB1234',
        name: 'John Doe',
        phone: '9876543210',
        vehicleModel: 'Honda City',
        lastVisit: '2023-10-15',
        services: [
            { date: '2023-10-15', service: 'Oil Change', mechanic: 'Rahul', status: 'Completed' },
            { date: '2023-08-20', service: 'Brake Repair', mechanic: 'Manoj', status: 'Completed' }
        ]
    },
    {
        vehicleNumber: 'MH12CD5678',
        name: 'Jane Smith',
        phone: '8765432109',
        vehicleModel: 'Toyota Corolla',
        lastVisit: '2023-11-05',
        services: [
            { date: '2023-11-05', service: 'Tire Replacement', mechanic: 'Akash', status: 'Completed' }
        ]
    }
];

const mechanics = ['Rahul', 'Manoj', 'Akash', 'Suresh'];

// Utility functions
function showAlert(message, type = 'info') {
    alert(message);
}

function validateForm(form) {
    const inputs = form.querySelectorAll('input[required], select[required]');
    for (let input of inputs) {
        if (!input.value.trim()) {
            showAlert(`${input.previousElementSibling.textContent} is required.`);
            return false;
        }
    }
    return true;
}

// Login functionality
function handleLogin(event) {
    event.preventDefault();
    const form = event.target;
    if (validateForm(form)) {
        // Simple validation - in real app, check against database
        showAlert('Login successful!');
        window.location.href = 'index.html';
    }
}

// Signup functionality
function handleSignup(event) {
    event.preventDefault();
    const form = event.target;
    const password = form.querySelector('#password').value;
    const confirmPassword = form.querySelector('#confirmPassword').value;

    if (password !== confirmPassword) {
        showAlert('Passwords do not match.');
        return;
    }

    if (validateForm(form)) {
        showAlert('Signup successful! Please login.');
        window.location.href = 'login.html';
    }
}

// Vehicle search functionality
function searchVehicle() {
    const vehicleNumber = document.getElementById('vehicleNumber').value.trim().toUpperCase();
    const customerDetails = document.getElementById('customerDetails');
    const serviceHistory = document.getElementById('serviceHistory');
    const notFound = document.getElementById('notFound');

    const customer = customers.find(c => c.vehicleNumber === vehicleNumber);

    if (customer) {
        // Show customer details
        customerDetails.innerHTML = `
            <table class="table">
                <thead>
                    <tr>
                        <th>Customer Name</th>
                        <th>Phone Number</th>
                        <th>Vehicle Model</th>
                        <th>Last Visit Date</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>${customer.name}</td>
                        <td>${customer.phone}</td>
                        <td>${customer.vehicleModel}</td>
                        <td>${customer.lastVisit}</td>
                    </tr>
                </tbody>
            </table>
        `;

        // Show service history
        let serviceRows = customer.services.map(service => `
            <tr>
                <td>${service.date}</td>
                <td>${service.service}</td>
                <td>${service.mechanic}</td>
                <td>${service.status}</td>
            </tr>
        `).join('');

        serviceHistory.innerHTML = `
            <h3>Service History</h3>
            <table class="table">
                <thead>
                    <tr>
                        <th>Date</th>
                        <th>Service Done</th>
                        <th>Mechanic</th>
                        <th>Status</th>
                    </tr>
                </thead>
                <tbody>
                    ${serviceRows}
                </tbody>
            </table>
        `;

        notFound.style.display = 'none';
    } else {
        customerDetails.innerHTML = '';
        serviceHistory.innerHTML = '';
        notFound.style.display = 'block';
    }
}

// Add customer functionality
function addCustomer(event) {
    event.preventDefault();
    const form = event.target;
    if (validateForm(form)) {
        // In real app, save to database
        showAlert('Customer added successfully!');
        form.reset();
    }
}

// Create service functionality
function createService(event) {
    event.preventDefault();
    const form = event.target;
    if (validateForm(form)) {
        // In real app, save to database
        showAlert('Service record created successfully!');
        form.reset();
    }
}

// Service history search
function searchServiceHistory() {
    const vehicleNumber = document.getElementById('searchVehicleNumber').value.trim().toUpperCase();
    const phoneNumber = document.getElementById('searchPhoneNumber').value.trim();
    const resultsTable = document.getElementById('serviceHistoryResults');

    let results = customers;

    if (vehicleNumber) {
        results = results.filter(c => c.vehicleNumber === vehicleNumber);
    }

    if (phoneNumber) {
        results = results.filter(c => c.phone === phoneNumber);
    }

    let rows = '';
    results.forEach(customer => {
        customer.services.forEach(service => {
            rows += `
                <tr>
                    <td>${customer.vehicleNumber}</td>
                    <td>${customer.name}</td>
                    <td>${service.service}</td>
                    <td>${service.mechanic}</td>
                    <td>${service.date}</td>
                    <td>${service.status}</td>
                </tr>
            `;
        });
    });

    resultsTable.innerHTML = rows;
}

// Generate bill functionality
function generateBill(event) {
    event.preventDefault();
    const form = event.target;
    if (validateForm(form)) {
        const vehicleNumber = document.getElementById('billVehicleNumber').value;
        const servicesDone = document.getElementById('servicesDone').value;
        const spareParts = document.getElementById('spareParts').value;
        const totalAmount = document.getElementById('totalAmount').value;

        const billSummary = document.getElementById('billSummary');
        billSummary.innerHTML = `
            <div class="card">
                <h3>Bill Summary</h3>
                <p><strong>Vehicle Number:</strong> ${vehicleNumber}</p>
                <p><strong>Services Done:</strong> ${servicesDone}</p>
                <p><strong>Spare Parts Used:</strong> ${spareParts}</p>
                <p><strong>Total Amount:</strong> ₹${totalAmount}</p>
            </div>
        `;

        showAlert('Bill generated successfully!');
    }
}

// Initialize page-specific functionality
document.addEventListener('DOMContentLoaded', function() {
    // Login form
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }

    // Signup form
    const signupForm = document.getElementById('signupForm');
    if (signupForm) {
        signupForm.addEventListener('submit', handleSignup);
    }

    // Vehicle search
    const searchBtn = document.getElementById('searchBtn');
    if (searchBtn) {
        searchBtn.addEventListener('click', searchVehicle);
    }

    // Add customer form
    const addCustomerForm = document.getElementById('addCustomerForm');
    if (addCustomerForm) {
        addCustomerForm.addEventListener('submit', addCustomer);
    }

    // Create service form
    const createServiceForm = document.getElementById('createServiceForm');
    if (createServiceForm) {
        createServiceForm.addEventListener('submit', createService);
    }

    // Service history search
    const searchHistoryBtn = document.getElementById('searchHistoryBtn');
    if (searchHistoryBtn) {
        searchHistoryBtn.addEventListener('click', searchServiceHistory);
    }

    // Generate bill form
    const generateBillForm = document.getElementById('generateBillForm');
    if (generateBillForm) {
        generateBillForm.addEventListener('submit', generateBill);
    }
});