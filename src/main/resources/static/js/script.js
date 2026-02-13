// API Base URL - Update this to match your backend URL
const API_BASE_URL = 'http://localhost:8086/EmployeeController';

// DOM Elements
const employeeForm = document.getElementById('employeeForm');
const employeeList = document.getElementById('employeeList');
const imageInput = document.getElementById('employeeImage');
const imagePreview = document.getElementById('imagePreview');
const loadingSpinner = document.getElementById('loadingSpinner');
const notification = document.getElementById('notification');

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    loadEmployees();
    setupEventListeners();
});

// Set up event listeners
function setupEventListeners() {
    // Form submission
    employeeForm.addEventListener('submit', handleFormSubmit);
    
    // Image preview
    imageInput.addEventListener('change', handleImagePreview);
}

// Handle form submission
async function handleFormSubmit(e) {
    e.preventDefault();
    
    // Show loading spinner
    showLoading(true);
    
    try {
        // Get form data
        const formData = new FormData();
        formData.append('employeeName', document.getElementById('employeeName').value);
        formData.append('employeeDept', document.getElementById('employeeDept').value);
        formData.append('employeeSalary', document.getElementById('employeeSalary').value);
        formData.append('employeeDesigination', document.getElementById('employeeDesigination').value);
        formData.append('employeeAddress', document.getElementById('employeeAddress').value);
        formData.append('employeeImage', imageInput.files[0]);
        
        // Send POST request
        const response = await fetch(`${API_BASE_URL}/createEmployee`, {
            method: 'POST',
            body: formData
        });
        
        if (response.ok) {
            const message = await response.text();
            showNotification('Employee created successfully!', 'success');
            employeeForm.reset();
            imagePreview.style.display = 'none';
            loadEmployees(); // Refresh the employee list
        } else {
            const errorText = await response.text();
            throw new Error(errorText || 'Failed to create employee');
        }
    } catch (error) {
        console.error('Error creating employee:', error);
        showNotification('Error creating employee: ' + error.message, 'error');
    } finally {
        showLoading(false);
    }
}

// Handle image preview
function handleImagePreview() {
    const file = imageInput.files[0];
    
    if (file) {
        const reader = new FileReader();
        
        reader.onload = function(e) {
            imagePreview.innerHTML = `<img src="${e.target.result}" alt="Preview">`;
            imagePreview.style.display = 'block';
        };
        
        reader.readAsDataURL(file);
    } else {
        imagePreview.style.display = 'none';
    }
}

// Load employees from API
async function loadEmployees() {
    showLoading(true);
    
    try {
        const response = await fetch(`${API_BASE_URL}/getEmployee`);
        
        if (response.ok) {
            const employees = await response.json();
            displayEmployees(employees);
        } else {
            throw new Error('Failed to fetch employees');
        }
    } catch (error) {
        console.error('Error loading employees:', error);
        showNotification('Error loading employees: ' + error.message, 'error');
    } finally {
        showLoading(false);
    }
}

// Display employees in the list
function displayEmployees(employees) {
    if (!employees || employees.length === 0) {
        employeeList.innerHTML = '<p class="no-employees">No employees found</p>';
        return;
    }
    
    employeeList.innerHTML = employees.map(employee => `
        <div class="employee-card" data-id="${employee.employeeId}">
            <div class="employee-image">
                <img src="data:image/jpeg;base64,${employee.employeeImage || ''}" alt="${employee.employeeName}">
            </div>
            <div class="employee-details">
                <h3>${employee.employeeName}</h3>
                <p><strong>Department:</strong> ${employee.employeeDept}</p>
                <p><strong>Designation:</strong> ${employee.employeeDesigination}</p>
                <p><strong>Salary:</strong> $${employee.employeeSalary}</p>
                <p><strong>Address:</strong> ${employee.employeeAddress}</p>
            </div>
            <button class="delete-btn" onclick="deleteEmployee(${employee.employeeId})">Delete</button>
        </div>
    `).join('');
}

// Delete employee
async function deleteEmployee(employeeId) {
    if (!confirm('Are you sure you want to delete this employee?')) {
        return;
    }
    
    showLoading(true);
    
    try {
        const formData = new FormData();
        formData.append('employeeId', employeeId);
        
        const response = await fetch(`${API_BASE_URL}/deleteEmployee`, {
            method: 'POST',
            body: formData
        });
        
        if (response.ok) {
            const message = await response.text();
            showNotification('Employee deleted successfully!', 'success');
            loadEmployees(); // Refresh the employee list
        } else {
            throw new Error('Failed to delete employee');
        }
    } catch (error) {
        console.error('Error deleting employee:', error);
        showNotification('Error deleting employee: ' + error.message, 'error');
    } finally {
        showLoading(false);
    }
}

// Show/hide loading spinner
function showLoading(show) {
    loadingSpinner.style.display = show ? 'flex' : 'none';
}

// Show notification
function showNotification(message, type) {
    notification.textContent = message;
    notification.className = `notification ${type}`;
    notification.classList.add('show');
    
    setTimeout(() => {
        notification.classList.remove('show');
    }, 3000);
}

// Add some interactive 3D effects to cards on mouse move
document.addEventListener('mousemove', function(e) {
    const cards = document.querySelectorAll('.card-3d');
    
    cards.forEach(card => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const angleY = (x - centerX) / 25;
        const angleX = (centerY - y) / 25;
        
        card.style.transform = `perspective(1000px) rotateX(${angleX}deg) rotateY(${angleY}deg) translateZ(10px)`;
    });
});

// Reset card transform when mouse leaves
document.addEventListener('mouseleave', function() {
    const cards = document.querySelectorAll('.card-3d');
    
    cards.forEach(card => {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateZ(0)';
    });
});