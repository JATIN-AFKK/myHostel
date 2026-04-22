// Modal functionality
const loginModal = document.getElementById('loginModal');

// Open the login modal
function openLogin() {
    loginModal.style.display = 'flex';
}

// Close the login modal
function closeLogin() {
    loginModal.style.display = 'none';
}

// Close modal if user clicks outside the login box
window.onclick = function(event) {
    if (event.target === loginModal) {
        closeLogin();
    }
}

// Handle Login Submission
function handleLogin(e) {
    e.preventDefault(); // Prevent page refresh
    const roll = document.getElementById('loginRoll').value;
    
    // In a real application, this would make an API call to a backend
    alert(`Welcome back, Student ${roll}! Login successful.`);
    
    // Clean up and close
    closeLogin();
    document.getElementById('loginRoll').value = '';
    document.getElementById('loginPass').value = '';
}

// Handle Leave Application Submission
function submitLeave(e) {
    e.preventDefault(); // Prevent page refresh
    const name = document.getElementById('studentName').value;
    
    // In a real application, this data would be sent to the backend server
    alert(`Leave application submitted successfully for ${name}. The warden will review your request.`);
    
    // Reset the form
    document.getElementById('leaveForm').reset();
}