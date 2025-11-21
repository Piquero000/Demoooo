const container = document.querySelector('.container');
const registerBtn = document.querySelector('.register-btn');
const loginBtn = document.querySelector('.login-btn');

registerBtn.addEventListener('click', () => {
    container.classList.add('active');
})

loginBtn.addEventListener('click', () => {
    container.classList.remove('active');
})
// for login notification
const socialButtons = document.querySelectorAll('.social-icons a');


socialButtons.forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.preventDefault(); 

    // Alamin kung anong icon ang na-click
    if (btn.querySelector('.bxl-google')) {
      alert("✅ Logged in with Google successfully");
    } else if (btn.querySelector('.bxl-facebook')) {
      alert("✅ Logged in with Facebook successfully");
    } else if (btn.querySelector('.bxl-github')) {
      alert("✅ Logged in with GitHub successfully");
    } else if (btn.querySelector('.bxl-linkedin')) {
      alert("✅ Logged in with LinkedIn successfully");
    }
  });
});
