document.addEventListener("DOMContentLoaded", function () {
  const form = document.querySelector(".needs-validation");
  const fullName = document.getElementById("fullName");
  const email = document.getElementById("email");
  const password = document.getElementById("password");
  const confirmPassword = document.getElementById("confirmPassword");
  const terms = document.getElementById("terms");

  // password requirement list items
  const pwItems = {
    length: document.getElementById("pw-length"),
    upper: document.getElementById("pw-upper"),
    lower: document.getElementById("pw-lower"),
    number: document.getElementById("pw-number"),
    special: document.getElementById("pw-special"),
  };

  // Regex / checks
  const namePattern = /^[a-zA-Z\s]{3,}$/;
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  //  to mark fields
  function markValid(field) {
    field.setCustomValidity("");
    field.classList.remove("is-invalid");
    field.classList.add("is-valid");
  }
  function markInvalid(field, message = "") {
    field.setCustomValidity(message || "Invalid field");
    field.classList.remove("is-valid");
    field.classList.add("is-invalid");
  }

  // NAME & EMAIL simple validators
  function validateName() {
    if (fullName.value.trim() === "") {
      fullName.classList.remove("is-valid", "is-invalid");
      fullName.setCustomValidity("");
      return;
    }
    if (namePattern.test(fullName.value.trim())) markValid(fullName);
    else markInvalid(fullName, "Enter at least 3 letters (letters only).");
  }

  function validateEmail() {
    if (email.value.trim() === "") {
      email.classList.remove("is-valid", "is-invalid");
      email.setCustomValidity("");
      return;
    }
    if (emailPattern.test(email.value.trim())) markValid(email);
    else markInvalid(email, "Enter a valid email address.");
  }

  // PASSWORD - detailed checks & checklist updates
  function validatePassword() {
    const val = password.value;

    const checks = {
      length: val.length >= 8,
      upper: /[A-Z]/.test(val),
      lower: /[a-z]/.test(val),
      number: /\d/.test(val),
      special: /[^A-Za-z0-9]/.test(val), // any non-alphanumeric
    };

    // update checklist UI
    Object.keys(checks).forEach((k) => {
      if (checks[k]) {
        pwItems[k].classList.add("met");
        pwItems[k].classList.remove("text-danger");
      } else {
        pwItems[k].classList.remove("met");
        pwItems[k].classList.add("text-danger");
      }
    });

    const allGood = Object.values(checks).every(Boolean);

    // If user hasn't typed anything yet, remove validation classes
    if (val === "") {
      password.classList.remove("is-valid", "is-invalid");
      password.setCustomValidity("");
    } else if (allGood) {
      markValid(password);
    } else {
      markInvalid(
        password,
        "Password must be at least 8 characters long, include uppercase, lowercase, number, and special character."
      );
    }


    validateConfirmPassword();
  }

  // CONFIRM PASSWORD
  function validateConfirmPassword() {
    const conf = confirmPassword.value;

    // if confirm is empty, clear state (don't show red immediately)
    if (conf === "") {
      confirmPassword.classList.remove("is-valid", "is-invalid");
      confirmPassword.setCustomValidity("");
      return;
    }

    if (password.value === conf) {
      markValid(confirmPassword);
    } else {
      markInvalid(confirmPassword, "Passwords do not match.");
    }
  }

  // TERMS
  function validateTerms() {
    if (terms.checked) {
      markValid(terms);
    } else {
      // checkbox should be required on submit
      terms.classList.remove("is-valid", "is-invalid");
      terms.setCustomValidity("");
    }
  }

  // event listeners
  fullName.addEventListener("input", validateName);
  email.addEventListener("input", validateEmail);
  password.addEventListener("input", validatePassword);
  confirmPassword.addEventListener("input", validateConfirmPassword);
  terms.addEventListener("change", validateTerms);

  // submit: run all validators and block submit if invalid
  form.addEventListener(
    "submit",
    function (event) {
      validateName();
      validateEmail();
      validatePassword();
      validateConfirmPassword();
      validateTerms();

      // If terms must be checked
      if (!terms.checked) {
        markInvalid(terms, "You must agree to terms.");
      }

      if (!form.checkValidity()) {
        event.preventDefault();
        event.stopPropagation();
         document.getElementById("formMessage").innerHTML = `
        <div class="alert alert-danger">❌ Please fix the errors above before submitting.</div>
      `;
      }
      else {
      event.preventDefault(); 
      document.getElementById("formMessage").innerHTML = `
        <div class="alert alert-success">✅ Registration successful! Welcome aboard 🎉</div>
      `;

    }

      form.classList.add("was-validated");
    },
    false
  );
});
