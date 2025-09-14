# 🚀 Sign Up Form with  Validation

This project is a **responsive sign-up form** built with **HTML, CSS, Bootstrap, and JavaScript**.  
It emphasizes **strong client-side validation** to ensure data integrity, enhance usability, and provide real-time feedback to users.  

---
## 📂 Project Structure

signup-form-validation/
├── index.html # Main HTML file containing the form
├── css/
│ └── styles.css # Custom styles
├── js/
│ └── validation.js # JavaScript validation logic
└── README.md # Project documentation

---

## ✨ Features
- 🎨 **Modern & Responsive Design** (desktop, tablet, mobile optimized)  
- 🔑 **Form Fields**: Full Name, Email, Password, Confirm Password, Terms & Conditions  
- ✅ **Client-Side Validation**:
  - Full Name cannot be empty  
  - Valid email format check  
  - Password rules:
    - At least **8 characters long**  
    - Must include **uppercase, lowercase, number, and special character**  
  - Confirm Password must match Password  
  - Terms & Conditions must be checked before submission  
- ⚡ **Real-time validation feedback** (instant checks while typing)  
- 🎉 **Success & Error Messages** after form submission  

---

## 🛠️ Setup Instructions
1. Clone or download this repository.  
2. Open the `index.html` file in your web browser.  
3. No additional setup required (Bootstrap CDN included).  

---

## 🖥️ Usage
- Fill in the **Full Name**, **Email**, and **Password fields**.  
- Confirm your password and agree to the **Terms & Conditions**.  
- Submit the form:
  - If fields are invalid → Red error messages appear.  
  - If all fields are valid → A green **success message** appears.  

---

## 📜 Example Validation Rules
- **Full Name** → Required  
- **Email** → Must follow format (e.g., `example@domain.com`)  
- **Password** →  
  - Minimum 8 characters  
  - At least 1 uppercase letter  
  - At least 1 lowercase letter  
  - At least 1 digit  
  - At least 1 special character (`!@#$%^&*`)  
- **Confirm Password** → Must match Password  
- **Terms** → Must be checked  

---

### Desktop View
_Left side info + illustration | Right side form_

### Mobile View
_Form adapts to fit full screen_

---



## 📄 License
This project is open-source and free to use.