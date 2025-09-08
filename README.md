# Message Display Web App  

A simple web application where the user can type a message in a text field, click a button, and see the message displayed below the button. If the text field is empty, an alert is shown and the paragraph remains empty.  

---

## Features  
- **Text Field with Placeholder:** Input box with placeholder text `"Your message"`.  
- **Button:** On click, the entered message is processed.  
- **Paragraph Output:** Displays the entered message below the button.  
- **Validation:**  
  - If the text field is not empty → message appears in the paragraph and the input field clears.  
  - If the text field is empty → alert `"Message is empty."` and the paragraph is cleared.  

---

## Project Structure  
```plaintext
project-root/
│── .vscode/               # VS Code settings
│── Frontend/              # Frontend-related code (HTML, CSS, JS if separated)
│── config/                # Configuration files (if any)
│── models/                # Models (future use if backend involved)
│── public/                # Public assets (CSS, JS, images)
│── views/                 # EJS/HTML view templates
│── index.js               # Main entry point (backend with Express if used)
│── package.json           # Node.js project metadata
│── package-lock.json      # Dependency lock file
│── .gitignore             # Ignored files
│── README.md              # Project documentation
