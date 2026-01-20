const menuBtn = document.querySelector('.menu-btn');
const navLinks = document.querySelector('.nav-links');

menuBtn.addEventListener('click',()=>{
    navLinks.classList.toggle('mobile-menu');
});

const form = document.getElementById("myForm");
const fullName = document.getElementById("fullName");
const email = document.getElementById("email");
const message = document.getElementById("formMessage");
const textarea = form.querySelector("textarea");

// Create inline error containers
const nameError = document.createElement("div");
const emailError = document.createElement("div");

[nameError, emailError].forEach(err => {
  err.style.color = "red";
  err.style.fontSize = "clamp(12px, 1.5vw, 14px)";
  err.style.marginTop = "5px";
  err.style.fontWeight = "500";
});

// Insert error containers after inputs
fullName.parentNode.appendChild(nameError);
email.parentNode.appendChild(emailError);

// Restore saved data on page load
window.addEventListener("DOMContentLoaded", () => {
  if (localStorage.getItem("fullName")) fullName.value = localStorage.getItem("fullName");
  if (localStorage.getItem("email")) email.value = localStorage.getItem("email");
  if (localStorage.getItem("messageText")) textarea.value = localStorage.getItem("messageText");
});

// Real-time validation and local storage
fullName.addEventListener("input", () => {
  localStorage.setItem("fullName", fullName.value);
  validateField("name");
});

email.addEventListener("input", () => {
  localStorage.setItem("email", email.value);
  validateField("email");
});

textarea.addEventListener("input", () => {
  localStorage.setItem("messageText", textarea.value);
});

form.addEventListener("submit", function(e) {
  e.preventDefault();

  // Reset messages
  clearTimeout(message.timeoutId);
  message.textContent = "";
  nameError.textContent = "";
  emailError.textContent = "";

  const nameVal = fullName.value.trim();
  const emailVal = email.value.trim();
  const nameRegex = /^[A-Za-z\s]+$/;

  let hasError = false;

  // Full Name Validation
  if (nameVal === "") {
    nameError.textContent = "Full Name is required";
    fullName.focus();
    hasError = true;
  } else if (!nameRegex.test(nameVal)) {
    nameError.textContent = "Full Name can only include letters";
    fullName.focus();
    hasError = true;
  } else if (nameVal.length < 3) {
    nameError.textContent = "Full Name must be at least 3 characters";
    fullName.focus();
    hasError = true;
  } else if (/\d/.test(nameVal) || /[^A-Za-z\s]/.test(nameVal)) {
    nameError.textContent = "Full Name cannot include numbers or special characters";
    fullName.focus();
    hasError = true;
  }

  // Email Validation
  if (emailVal === "") {
    emailError.textContent = "Email is required";
    if (!hasError) email.focus();
    hasError = true;
  } else {
    const missingParts = [];
    if (!emailVal.includes("@")) missingParts.push("missing '@'");
    if (!emailVal.toLowerCase().includes("gmail")) missingParts.push("missing 'gmail'");
    if (!emailVal.includes(".com")) missingParts.push("missing '.com'");

    if (missingParts.length > 0) {
      emailError.textContent = `Email error: ${missingParts.join(", ")}`;
      if (!hasError) email.focus();
      hasError = true;
    }
  }

  // If any error, show global message
  if (hasError) {
    showMessage("All fields are required", "error");
    return;
  }

  // All checks passed
  showMessage("Form successfully submitted!", "success");

  // Clear form fields and local storage
  fullName.value = "";
  email.value = "";
  textarea.value = "";
  localStorage.removeItem("fullName");
  localStorage.removeItem("email");
  localStorage.removeItem("messageText");
});

// Field-specific validation
function validateField(field) {
  if (field === "name") {
    const val = fullName.value.trim();
    nameError.textContent = "";
    if (val === "") {
      nameError.textContent = "Full Name is required";
    } else if (!/^[A-Za-z\s]+$/.test(val)) {
      nameError.textContent = "Full Name can only include letters";
    } else if (val.length < 3) {
      nameError.textContent = "Full Name must be at least 3 characters";
    } else if (/\d/.test(val) || /[^A-Za-z\s]/.test(val)) {
      nameError.textContent = "Full Name cannot include numbers or special characters";
    }
  }

  if (field === "email") {
    const val = email.value.trim();
    emailError.textContent = "";
    if (val === "") {
      emailError.textContent = "Email is required";
    } else {
      const missingParts = [];
      if (!val.includes("@")) missingParts.push("missing '@'");
      if (!val.toLowerCase().includes("gmail")) missingParts.push("missing 'gmail'");
      if (!val.includes(".com")) missingParts.push("missing '.com'");
      if (missingParts.length > 0) {
        emailError.textContent = `Email error: ${missingParts.join(", ")}`;
      }
    }
  }
}

// Show global message with styling, animation, sound, and confetti
function showMessage(msg, type) {
  const icon = type === "success" ? "✅ " : "❌ ";
  message.textContent = icon + msg;

  // Responsive base styles
  message.style.position = "relative";
  message.style.opacity = "0";
  message.style.transform = "translateY(-20px)";
  message.style.transition = "opacity 0.5s ease, transform 0.5s ease";
  message.style.fontSize = "clamp(10px, 1vw, 14px)";
  message.style.marginBottom = "6px";
  message.style.fontWeight = "bold";
  message.style.textAlign = "center";
  message.style.padding = "6px";
  message.style.borderRadius = "50px";
  message.style.maxWidth = "90%";
  message.style.marginInline = "auto";

  // Type-specific styles
  if (type === "success") {
    message.style.color = "green";
    message.style.backgroundColor = "#e6ffe6";
    message.style.border = "1px solid green";
    launchConfetti();
  } else {
    message.style.color = "red";
    message.style.backgroundColor = "pink";
    message.style.border = "1px solid red";
  }

  playSound(type);

  // Animate in
  setTimeout(() => {
    message.style.opacity = "1";
    message.style.transform = "translateY(0)";
  }, 50);

  // Fade out after 6 seconds
  message.timeoutId = setTimeout(() => {
    message.style.opacity = "0";
    message.style.transform = "translateY(-20px)";
  }, 6000);
}

// Confetti burst
function launchConfetti() {
  for (let i = 0; i < 30; i++) {
    const confetti = document.createElement("div");
    confetti.style.position = "fixed";
    confetti.style.width = "8px";
    confetti.style.height = "8px";
    confetti.style.backgroundColor = `hsl(${Math.random() * 360}, 100%, 50%)`;
    confetti.style.top = `${Math.random() * window.innerHeight}px`;
    confetti.style.left = `${Math.random() * window.innerWidth}px`;
    confetti.style.opacity = "1";
    confetti.style.borderRadius = "50%";
    confetti.style.zIndex = "9999";
    confetti.style.transition = "all 2s ease-out";

    document.body.appendChild(confetti);

    setTimeout(() => {
      confetti.style.top = `${window.innerHeight}px`;
      confetti.style.opacity = "0";
    }, 50);

    setTimeout(() => {
      confetti.remove();
    }, 2000);
  }
}

// Play sound effect
function playSound(type) {
  const audio = new Audio(type === "success" ? "Script/success-340660.mp3" : "Script/error-126627.mp3");
  audio.play();
}

