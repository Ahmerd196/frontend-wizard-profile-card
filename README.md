# 🧙 Frontend Wizards — Stage 0: Testable Profile Card

A responsive, accessible Profile Card built with HTML, CSS, and Vanilla JS.

## 🧠 Features
- Semantic HTML
- Responsive layout using Flexbox
- Live current time in milliseconds
- Accessible and keyboard-friendly
- Hosted on Netlify / GitHub Pages

## 🧩 Data Test IDs
Each element includes a `data-testid` for automated testing.

## ⚙️ How to Run Locally
```bash
git clone https://github.com/yourusername/frontend-wizard-profile-card.git
cd frontend-wizard-profile-card
open index.html


````markdown
# 🌟 Frontend Wizards - Stage 1 Task

## 📱 Project Overview
This project is part of the **Frontend Wizards Internship (Stage 1)**.  
It builds on the **Stage 0 Portfolio Card**, extending it into a **multi-page web application** that includes:
- A **Contact Us** page with full form validation and accessibility support.
- An **About Me** page showcasing reflections and goals.
- Continued use of **semantic HTML**, **responsive design**, and **accessible navigation**.

---

## 🧩 Pages & Features

### 🏠 Home (Portfolio Card)
- Displays personal profile information.
- Built with semantic HTML and styled for responsiveness.

### 📞 Contact Us Page
- Includes a contact form with the following fields:
  - Full Name (`data-testid="test-contact-name"`)
  - Email (`data-testid="test-contact-email"`)
  - Subject (`data-testid="test-contact-subject"`)
  - Message (`data-testid="test-contact-message"`)
- Form validation rules:
  - All fields are required.
  - Email must follow a valid format (e.g., `name@example.com`).
  - Message must be at least 10 characters long.
- Displays **error messages** for invalid inputs and a **success message** upon valid submission.
- Fully keyboard accessible with proper `<label>` and `aria-describedby` usage.

### 👤 About Me Page
- Structured with semantic elements:
  - `<main>` for main content.
  - `<section>` for each reflection area.
- Required sections:
  - Bio (`data-testid="test-about-bio"`)
  - Goals (`data-testid="test-about-goals"`)
  - Areas of low confidence (`data-testid="test-about-confidence"`)
  - Note to future self (`data-testid="test-about-future-note"`)
  - Extra thoughts (`data-testid="test-about-extra"`)
- Accessible and visually organized using headings (`<h2>`, `<h3>`).

---

## 💡 Accessibility & Semantic Design
- All forms use labels linked with `for` attributes.
- Error messages are associated with input fields using `aria-describedby`.
- Semantic tags like `<main>`, `<section>`, `<header>`, `<footer>`, and `<nav>` are used.
- Fully **keyboard navigable** and **responsive** on mobile, tablet, and desktop.

---

## 🛠️ Technologies Used
- **HTML5** (Semantic structure)
- **CSS3** (Responsive design and layout)
- **JavaScript (ES6)** (Form validation logic)
- **GitHub Pages** (Deployment)

---

## 🚀 Live Demo
🔗 **Live URL:** [https://ahmerd196.github.io/frontend-wizard-profile-card/](https://ahmerd196.github.io/frontend-wizard-profile-card/)

📂 **GitHub Repository:** [https://github.com/Ahmerd196/frontend-wizard-profile-card](https://github.com/Ahmerd196/frontend-wizard-profile-card)

---

## 🧭 How to Run Locally
1. Clone this repository:
   ```bash
   git clone https://github.com/Ahmerd196/frontend-wizard-profile-card.git
````

2. Open the folder:

   ```bash
   cd frontend-wizard-profile-card
   ```
3. Open `index.html` in your browser.

---

## ✅ Author

**Ahmad Abdurrahman Muhammad**
Frontend Developer Intern — *Frontend Wizards*
Languages: English | Hausa | Yoruba
📧 Ahmerd196@gmail.com

---

## 🏁 Acknowledgements

* [MDN Web Docs](https://developer.mozilla.org/)
* [W3C Accessibility Guidelines](https://www.w3.org/WAI/)
* Frontend Wizards Team 💫
