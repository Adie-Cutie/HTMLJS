function validateForm() {
    const email = document.getElementById('exampleInputEmail1').value;
    const password = document.getElementById('exampleInputPassword1').value;

    console.log('Email:', email);
    console.log('Password:', password);

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert('Please enter a valid email address');
        return false;
    }

    // Password validation (at least 8 characters)
    if (password.length < 8) {
        alert('Password must be at least 8 characters long');
        return false;
    }

    alert('Form submitted successfully!');
    return true;
}