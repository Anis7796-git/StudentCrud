<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8"%>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Employee Management System</title>
    <link rel="stylesheet" href="css/style.css">
</head>
<body>
    <!-- 3D Background Elements -->
    <div class="bg-cube"></div>
    <div class="bg-cube"></div>
    <div class="bg-cube"></div>
    
    <div class="container">
        <header class="header">
            <h1 class="title-3d">Employee Management System</h1>
            <p class="subtitle">Manage your employees with style</p>
        </header>
        
        <div class="main-content">
            <!-- Employee Form Section -->
            <section class="form-section">
                <div class="card-3d">
                    <h2>Add New Employee</h2>
                    <form id="employeeForm" enctype="multipart/form-data">
                        <div class="form-group">
                            <label for="employeeName">Name</label>
                            <input type="text" id="employeeName" name="employeeName" required>
                        </div>
                        
                        <div class="form-group">
                            <label for="employeeDept">Department</label>
                            <input type="text" id="employeeDept" name="employeeDept" required>
                        </div>
                        
                        <div class="form-group">
                            <label for="employeeSalary">Salary</label>
                            <input type="number" id="employeeSalary" name="employeeSalary" required>
                        </div>
                        
                        <div class="form-group">
                            <label for="employeeDesigination">Designation</label>
                            <input type="text" id="employeeDesigination" name="employeeDesigination" required>
                        </div>
                        
                        <div class="form-group">
                            <label for="employeeAddress">Address</label>
                            <textarea id="employeeAddress" name="employeeAddress" required></textarea>
                        </div>
                        
                        <div class="form-group">
                            <label for="employeeImage">Employee Image</label>
                            <input type="file" id="employeeImage" name="employeeImage" accept="image/*" required>
                            <div class="image-preview" id="imagePreview"></div>
                        </div>
                        
                        <button type="submit" class="btn-3d">Add Employee</button>
                    </form>
                </div>
            </section>
            
            <!-- Employee List Section -->
            <section class="list-section">
                <div class="card-3d">
                    <h2>Employee List</h2>
                    <div class="employee-list" id="employeeList">
                        <!-- Employee cards will be dynamically added here -->
                    </div>
                </div>
            </section>
        </div>
    </div>
    
    <!-- Loading Spinner -->
    <div class="loading-spinner" id="loadingSpinner">
        <div class="spinner-3d"></div>
    </div>
    
    <!-- Notification -->
    <div class="notification" id="notification"></div>
    
    <script src="js/script.js"></script>
</body>
</html>