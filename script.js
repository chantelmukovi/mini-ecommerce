// WAIT UNTIL PAGE LOADS
document.addEventListener("DOMContentLoaded", function () {

    let cart = 0;
  
    // ADD TO CART
    window.addToCart = function () {
      cart++;
      document.querySelectorAll("#cartCount").forEach(el => {
        el.textContent = cart;
      });
    };
  
    // FORM VALIDATION
    window.validateForm = function () {
      const email = document.getElementById("email").value;
  
      if (!email.includes("@")) {
        alert("Please enter a valid email");
        return false;
      }
  
      alert("Message sent successfully");
      return true;
    };
  
    // TOGGLE THEME (FIXED)
    window.toggleTheme = function () {
      document.body.classList.toggle("dark");
    };
  
    // GREETING & DATE
    const hour = new Date().getHours();
    let greet = "Good Evening";
  
    if (hour < 12) greet = "Good Morning";
    else if (hour < 18) greet = "Good Afternoon";
  
    const greetEl = document.getElementById("greeting");
    const dateEl = document.getElementById("date");
  
    if (greetEl) greetEl.textContent = greet;
    if (dateEl) dateEl.textContent = new Date().toDateString();
  
  });
  