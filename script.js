// Safely update time only if #currentTime exists
function updateTime() {
  const timeElement = document.getElementById("currentTime");
  if (timeElement) {
    // Show readable time
    timeElement.textContent = Date.now();    
  }
}

// Set time on load
updateTime();

// Optionally update every second
setInterval(updateTime, 1000);

// Contact Form Validation
const form = document.getElementById("contactForm");

if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    // Get input values
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();

    // Error message elements
    const errorName = document.getElementById("error-name");
    const errorEmail = document.getElementById("error-email");
    const errorSubject = document.getElementById("error-subject");
    const errorMessage = document.getElementById("error-message");
    const successMessage = document.getElementById("successMessage");

    // Reset messages
    [errorName, errorEmail, errorSubject, errorMessage].forEach(el => el.textContent = "");
    successMessage.hidden = true;

    // Validation
    let valid = true;

    if (name === "") {
      errorName.textContent = "Full name is required.";
      valid = false;
    }

    if (email === "") {
      errorEmail.textContent = "Email is required.";
      valid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errorEmail.textContent = "Please enter a valid email (name@example.com).";
      valid = false;
    }

    if (subject === "") {
      errorSubject.textContent = "Subject is required.";
      valid = false;
    }

    if (message === "") {
      errorMessage.textContent = "Message is required.";
      valid = false;
    } else if (message.length < 10) {
      errorMessage.textContent = "Message must be at least 10 characters.";
      valid = false;
    }

    // If valid, show success message
    if (valid) {
      successMessage.hidden = false;
      successMessage.textContent = "✅ Message sent successfully!";
      form.reset();
    }
  });
}


// // Contact Form Validation
// const form = document.getElementById("contactForm");
// if (form) {
//   form.addEventListener("submit", (e) => {
//     e.preventDefault();

//     // Get input values
//     const name = document.getElementById("name").value.trim();
//     const email = document.getElementById("email").value.trim();
//     const subject = document.getElementById("subject").value.trim();
//     const message = document.getElementById("message").value.trim();

//     // Error message elements
//     const errorName = document.getElementById("error-name");
//     const errorEmail = document.getElementById("error-email");
//     const errorSubject = document.getElementById("error-subject");
//     const errorMessage = document.getElementById("error-message");
//     const successMessage = document.getElementById("successMessage");

//     // Reset messages
//     [errorName, errorEmail, errorSubject, errorMessage].forEach(el => el.textContent = " ");
//     successMessage.hidden = true;

//     // Validation
//     let valid = true;

//     if (name === " ") {
//       errorName.textContent = "Full name is required.";
//       valid = false;
//     }

//     if (!email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
//       errorEmail.textContent = "Please enter a valid email (name@example.com).";
//       valid = false;
//     }

//     if (subject === " ") {
//       errorSubject.textContent = "Subject is required.";
//       valid = false;
//     }

//     if (message.length < 10) {
//       errorMessage.textContent = "Message must be at least 10 characters.";
//       valid = false;
//     }

//     // If valid, show success message
//     if (valid) {
//       successMessage.hidden = false;
//       form.reset();
//     }
//   });
// }
