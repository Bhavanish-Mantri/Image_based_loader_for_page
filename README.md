# 🌥️ Landing Page Intro with Image-Based Loader

A modern landing page intro animation where the **main website content appears only after the background image finishes loading**.  
This project demonstrates controlled loading states, smooth transitions, and clean separation between a loader screen and actual page content.

---

## 🔗 Live Demo

👉 **Live Project:**  
https://bhavanish-mantri.github.io/Image_based_loader_for_page/

---

## 📌 Project Overview

This project implements a **blur-based loading screen** that:
- Displays loading progress (0–100%)
- Gradually removes blur from a background image
- Transitions smoothly into the landing page **only after loading completes**

Unlike time-based loaders, this project is designed to be **extendable to real asset loading scenarios**.

---

## 🎯 Key Features

- ✅ Blurry loading animation with percentage indicator  
- ✅ Smooth transition from loader → landing page  
- ✅ Loader is **removed from the DOM** after completion  
- ✅ Landing page content loads **after image is ready**  
- ✅ Clean UI with hero section and call-to-action  
- ✅ Uses `requestAnimationFrame` for smooth animation  

---

## 🧠 Concepts Demonstrated

- `requestAnimationFrame` for animation timing  
- DOM manipulation & lifecycle control  
- CSS blur and opacity transitions  
- Asset-aware loading behavior  
- Clean separation of UI layers (loader vs content)  

---

## 🗂️ Project Structure
```
project
│
├── index.html
├── style.css
├── script.js
└── README.md
```

---

## ⚙️ How It Works

1. Loader screen is shown immediately on page load  
2. Loading percentage updates dynamically  
3. Background blur decreases progressively  
4. After loading completes:
   - Loader fades out
   - Loader is removed from the DOM
   - Landing page becomes visible  

This prevents users from seeing partially loaded content.

---

## 🚧 Project Status & Future Scope

🔹 **Current Status:**  
The landing page UI is intentionally minimal and serves as a placeholder to demonstrate the loader and transition logic.

🔹 **Future Enhancements (Planned):**
- Full multi-section landing page (About, Services, Contact)
- Real asset-based loading instead of simulated progress
- Navigation bar and smooth scrolling
- Responsive layout for mobile and tablets
- Skip-intro option for returning users

> The goal is to evolve this into a **fully functional website** while keeping the loader logic reusable.

---

## 🧑‍💻 Author

Developed as a frontend learning project focused on animation control, loading strategies, and clean UI transitions.

---

## 📄 License

This project is open for learning and personal use.
