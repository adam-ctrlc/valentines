# Valentine's Day App 💌

A modern, interactive, and beautifully designed "Will you be my Valentine?" web application. This project uses glassmorphism design, smooth interactive animations, and allows users to generate custom sharing links for their special someone.

## Features ✨

- **Modern Glassmorphism UI:** Crisp styling with blurred backgrounds, gradients, and soft shadows.
- **Responsive Design:** Fully scaled for both desktop and mobile devices.
- **Interactive "No" Button:** The "No" button is elusive! It intelligently glides away when you try to mouse-hover or touch it, ensuring the only answer is "Yes"!
- **Custom Link Generation:** Click the global "Send to someone" floating widget to enter a Valentine's name (e.g., "Maria") and generate a custom link like `index.html?name=Maria`.
- **Celebratory Confetti Effects:** Pressing "Yes!" rewards the user with a customized success message and full-screen falling confetti animation.
- **Powered by Google Fonts & Material Symbols:** Clean styling with `Outfit` typography and rounded material symbols.

## File Structure 📂

- `index.html` — The main structure of the web app, clean and free of embedded styles or scripts.
- `style.css` — Contains responsive design layouts, CSS variables, keyframe animations, and modal styling.
- `script.js` — Built with jQuery to handle the modal popup, button escaping logic, dynamic name injection from URL parameters, and the canvas-free HTML div confetti generator.

## Usage 🚀

1. Clone or download the repository.
2. Open `index.html` directly in any modern web browser.
3. Use the **Send to someone** button to type a name and automatically copy your personalized link!
