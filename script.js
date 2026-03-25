// Access DOM elements
const clickBtn = document.getElementById("clickBtn");
const textInput = document.getElementById("textInput");
const selectInput = document.getElementById("selectInput");
const myForm = document.getElementById("myForm");
const formInput = document.getElementById("formInput");
const output = document.getElementById("output");

// Implement click event
clickBtn.addEventListener("click", () => {
  output.textContent = "Button clicked!";
});

// Implement input event
textInput.addEventListener("input", (e) => {
  output.textContent = "Input: " + e.target.value;
});

// Implement change event
selectInput.addEventListener("change", (e) => {
  output.textContent = "Selected: " + e.target.value;
});

// Implement submit event
myForm.addEventListener("submit", (e) => {
  e.preventDefault();
  output.textContent = "Form submitted with: " + formInput.value;
});

// Implement keyup event
textInput.addEventListener("keyup", (e) => {
  output.textContent = "Last key: " + e.key;
});

// Implement mouseover and mouseout events
clickBtn.addEventListener("mouseover", () => {
  output.textContent = "Mouse over button";
});

clickBtn.addEventListener("mouseout", () => {
  output.textContent = "Mouse out of button";
});

// Implement focus and blur events
textInput.addEventListener("focus", () => {
  textInput.style.borderColor = "#ff0000";
});

textInput.addEventListener("blur", () => {
  textInput.style.borderColor = "#ccc";
});
