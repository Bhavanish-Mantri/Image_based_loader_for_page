# 🌥️ Landing Page Intro with Image-Based Loader

A modern landing page intro animation where the **main website content appears only after the background image finishes loading**.  
This project demonstrates controlled loading states, smooth transitions, and clean separation between a loader screen and actual page content.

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

## ⚙️ How It Works (Logic Flow)

1. Loader screen is displayed on page load  
2. Loading percentage updates visually  
3. Background blur decreases progressively  
4. Once loading completes:
   - Loader fades out
   - Loader is removed from DOM
   - Landing page content becomes visible

This ensures the user never sees an incomplete UI.

---


## 🛠️ Possible Improvements

- 🔹 Replace simulated loading with real asset tracking  
- 🔹 Add “Skip Intro” button  
- 🔹 Store visit state using `localStorage`  
- 🔹 Make loader reusable as a JS module  
- 🔹 Improve mobile responsiveness  

---


## 📚 Learning Outcome

This project goes beyond a visual effect and demonstrates:
> How to control **when** and **how** a webpage becomes visible based on loading state.

---

## 📄 License

This project is open for learning and personal use.
