// Register
function registerUser(event) {
  event.preventDefault(); 

  const name = document.getElementById('fullname').value;
  const email = document.getElementById('email').value;
  const mobile = document.getElementById('mobilenumber').value;
  const password = document.getElementById('password').value;

  fetch('http://localhost:5000/register', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ name, email, mobile, password })
  })
  .then(res => res.json())
  .then(data => {
    alert(data.message);
    window.location.href = 'login.html';
  })
  .catch(err => {
    alert('Registration failed');
  });
}

// Login
function loginUser(event) {
  event.preventDefault(); 

  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;

  fetch('http://localhost:5000/login', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ email, password })
  })
  .then(res => res.json())
  .then(data => {
    alert(data.message);
    window.location.href = 'home.html';
  })
  .catch(err => {
    alert('Login failed');
  });
}