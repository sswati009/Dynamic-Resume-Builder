
# Dynamic Resume Builder

A responsive and editable resume builder built using React.
Users can update their details in real time and download the resume as a PDF.

---

## 🚀 Features

* ✏️ Edit resume details live (name, role, bio, skills)
* 💾 Data persistence using localStorage
* 🌙 Dark / Light mode toggle
* 📄 Download resume as PDF
* 📱 Responsive layout using Bootstrap
* ⚡ Component-based architecture

---

## 🛠️ Tech Stack

* React (Functional Components + Hooks)
* JavaScript (ES6+)
* Bootstrap (UI layout)
* html2canvas + jsPDF (PDF export)

---

## 📂 Project Structure

```
src/
 ├── components/
 │    ├── Header.js
 │    ├── Profile.js
 │    ├── Skills.js
 │    ├── Experience.js
 │    ├── Education.js
 │    ├── EditForm.js
 │
 ├── data/
 │    └── profileData.js
 │
 ├── App.js
 ├── App.css
```

---

## ⚙️ Installation & Setup

1. Clone the repository

```
git clone https://github.com/your-username/resume-builder.git
```

2. Navigate to project folder

```
cd resume-builder
```

3. Install dependencies

```
npm install
```

4. Run the app

```
npm start
```

---

## 📄 Usage

* Edit your details in the left panel
* Preview updates instantly on the right
* Toggle theme using the button
* Click "Download PDF" to export your resume

---

## ⚠️ Limitations

* Experience & Education are not fully editable yet
* PDF layout may vary slightly depending on screen size
* No backend (data stored locally)

---

## 🔮 Future Improvements

* Add/remove experience dynamically
* Multiple resume templates
* Backend integration (Firebase / MongoDB)
* Drag-and-drop section reordering
* Better UI/UX and animations

---

## 📌 Author

Developed by **Jiya**

---

## 📜 License

This project is open-source and available under the MIT License.
