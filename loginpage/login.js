// Form validation and interaction
document.addEventListener("DOMContentLoaded", function () {
  const signupForm = document.getElementById("signupForm");
  const signinForm = document.getElementById("signinForm");
  const toggle = document.getElementById("toggle");

  // Sign Up Form Validation
  signupForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const password = this.querySelector('input[type="password"]').value;
    const confirmPassword = this.querySelectorAll('input[type="password"]')[1]
      .value;

    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    if (password.length < 6) {
      alert("Password must be at least 6 characters long!");
      return;
    }

    // Simulate successful signup
    alert(
      "Account created successfully! Please check your email for verification."
    );
    this.reset();
  });

  // Sign In Form Validation
  signinForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const email = this.querySelector('input[type="email"]').value;
    const password = this.querySelector('input[type="password"]').value;

    if (!email || !password) {
      alert("Please fill in all fields!");
      return;
    }

    // Simulate successful login
    alert("Login successful! Redirecting to your dashboard...");
    this.reset();
  });

  // Social login buttons
  document.querySelectorAll(".social-btn").forEach((button) => {
    button.addEventListener("click", function () {
      const platform = this.classList.contains("google")
        ? "Google"
        : "Facebook";
      alert(`Redirecting to ${platform} authentication...`);
    });
  });

  // Forgot password link
  document
    .querySelector(".forgot-password")
    .addEventListener("click", function (e) {
      e.preventDefault();
      alert("Password reset link will be sent to your email!");
    });
});
