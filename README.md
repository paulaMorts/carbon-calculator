# 🌱 carbon Calculator

Carbon Calculator is a web application developed to simulate the environmental impact of trips by estimating CO₂ emissions based on traveled distance, transportation method, and route profile.

The main goal of the project is to encourage more conscious and sustainable decisions, allowing users to compare transportation options and better understand their environmental impact.

This project was developed using Github Copilot.

---

## 📌 About the Project

This project was developed as part of the **DIO (Digital Innovation One)** challenge using:

- Semantic HTML5
- Responsive CSS3
- Vanilla JavaScript
- Modular architecture
- BEM naming convention

The application provides:

✅ Automatic carbon emission calculation  
✅ Transport mode comparison  
✅ Carbon credit simulation  
✅ Predefined Brazilian routes  
✅ Modern and responsive interface  

---

# 🚀 Features

## ✈️ Emission Calculation

The system calculates estimated CO₂ emissions based on:

- Travel distance
- Selected transportation method
- Configurable emission factors

---

## 🗺️ Route Autocomplete

The application includes a database with several popular Brazilian routes, allowing:

- City autocomplete
- Automatic distance filling
- Bidirectional route search

---

## 🚲 Transportation Comparison

Compare emissions between:

- 🚲 Bicycle
- 🚗 Car
- 🚌 Bus
- 🚛 Truck

---

## 🌳 Carbon Credits

The application estimates:

- Required carbon credits
- Estimated price range
- Environmental compensation potential

---

# 📂 Project Structure

```bash
Carbon-Calculator/
│
├── index.html
│
├── css/
│   └── styles.css
│
├── js/
│   ├── app.js
│   ├── calculator.js
│   ├── config.js
│   ├── routes-data.js
│   └── ui.js
│
└── README.md
````

---

# 🧠 JavaScript Architecture

## `routes-data.js`

Responsible for the application's route database.

### Contains:

* Popular Brazilian routes
* Method for listing cities
* Method for searching route distances

### Global Object

```javascript
RoutesDB
```

---

## `config.js`

Centralizes all system configurations.

### Contains:

* Emission factors
* Transportation settings
* Carbon credit settings
* Automatic datalist population
* Distance autofill system

### Global Object

```javascript
CONFIG
```

---

## `calculator.js`

Responsible for environmental calculations.

### Features:

* Emission calculation by transportation method
* Transportation comparison
* CO₂ savings calculation
* Carbon credit calculation
* Price estimation

### Global Object

```javascript
Calculator
```

---

## `ui.js`

Responsible for rendering the interface.

### Features:

* Dynamic result rendering
* Card rendering
* Visual comparisons
* Currency formatting
* Loading states

### Global Object

```javascript
UI
```

---

## `app.js`

Main application file.

### Responsible for:

* Application initialization
* Form events
* Validation handling
* Main application flow

---

# 🎨 Design System

## 🌿 Color Palette

```css
--primary: #2563eb; 
--secondary: #1d4ed8; 
--accent: #60a5fa;

--danger: #ef4444;
--warning: #f59e0b;
--info: #3b82f6;

--text: #1f2937;
--text-light: #6b7280;

--bg: #f3f4f6;
--white: #ffffff;
```

---

## 📐 CSS Convention

The project uses:

* **BEM** methodology
* CSS Custom Properties
* Responsive layouts
* Grid and Flexbox
* Micro animations

---

# 📱 Responsiveness

The application is fully responsive:

| Device  | Support |
| ------- | ------- |
| Mobile  | ✅       |
| Tablet  | ✅       |
| Desktop | ✅       |

---

# ⚙️ How to Run

## 1️⃣ Clone the repository

```bash
git clone https://github.com/your-username/carbon-calculator.git
```

---

## 2️⃣ Access the project folder

```bash
cd carbon-calculator
```

---

## 3️⃣ Open the project

Simply open the file:

```bash
index.html
```

in any modern browser.

---

# 🧪 Technologies Used

* HTML5
* CSS3
* JavaScript ES6+
* Google Fonts/System Fonts
* Flexbox
* CSS Grid

---

# 🌎 Concepts Explored

This project explores:

* Digital sustainability
* Responsive UX/UI
* DOM manipulation
* JavaScript modularization
* Functional programming
* Frontend code organization

---

# 📊 Calculation Example

### Trip:

São Paulo → Rio de Janeiro

### Distance:

430 km

### Transportation:

🚗 Car

### Result:

```text
51.60 kg CO₂
```

---

# 💡 Future Improvements

* Integration with real map APIs
* Travel history
* Statistical dashboard
* Dark mode
* PDF export
* Carbon API integration

---

# 🤝 Contribution

Contributions are welcome!

Feel free to:

* Open issues
* Submit pull requests
* Improve documentation
* Suggest new features

---

# 📄 License

This project is licensed under the MIT License.

---

# ❤️ Credits

Developed with ❤️ for the DIO Challenge
Github Copilot Project