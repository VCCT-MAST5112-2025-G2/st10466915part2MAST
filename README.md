# 📱 ST10466915POE – Expo Mobile Application

## 📌 Project Overview

This is a React Native mobile application built using **Expo** and **Expo Router**. The app demonstrates structured navigation using tabs and stacks, state management with React Context, and a clean UI suitable for academic submission.

The project was developed and tested using **Expo SDK 54** and is intended to run without errors when launched via the Expo CLI.

---

## 🛠️ Tech Stack

* **React Native**
* **Expo (SDK 54)**
* **Expo Router**
* **TypeScript**
* **React Context API**

---

## 📂 Project Structure

```
app/
├── (tabs)/
│   ├── _layout.tsx
│   ├── home.tsx
│   ├── add.tsx
│   ├── guest.tsx
│   ├── menuscreens.tsx
│   └── components/
│       └── MenuCard.tsx
│
├── _layout.tsx
│
src/
├── context/
│   ├── MenuContext.tsx
│   
│
utils/
└── calculations.ts
└── Providers.tsx

package.json
package-lock.json
README.md

```
## Github Link:
### https://github.com/VCCT-MAST5112-2025-G2/st10466915POE.git

## Youtube Link:
### https://youtube.com/shorts/jYUzoKdUWuo?feature=share
---

## ▶️ How to Run the App

### 1️⃣ Install Dependencies

```powershell
npm install
```

### 2️⃣ Start the Development Server

```powershell
npx expo start --tunnel
```

### 3️⃣ Open the App

* Scan the QR code using **Expo Go** on a mobile device
* OR run on an Android/iOS emulator

---

## 📱 Navigation

* **Home Tab** – Displays the main application content
* **Add Dish Tab** – Allows adding new menu items
* **Guest View Tab** – Read-only view for guests

Navigation is implemented using **Expo Router Tabs and Stack layouts**.

---

## ⚠️ Important Notes for Markers

* This project is locked to **Expo SDK 54**
* Any warnings about newer Expo SDK versions do **not** affect functionality
* The app runs correctly using the provided commands
* No runtime errors occur on startup

If Expo Go prompts about newer SDK versions, simply run the project using the Expo CLI as described above.

---

## 📦 Dependency Stability

All dependencies are defined in `package.json` and `package-lock.json` to ensure consistent behavior across environments.

---

## 👤 Student Information

* **Student Number:** ST10466915
* **Student Name:** Yusuf Nacerodien
* **Module:** Mobile Application Development
* **Institution:** IIE Varsity College, Cape Town

---

## Changelog
See `CHANGELOG.md` for a detailed history of updates and changes made to this project.


## ✅ Submission Ready

This project is complete, stable, and ready for academic submission.