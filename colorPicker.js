const colorPicker = document.getElementById('color-picker');
const changeColor = document.getElementById('change color');

const savedColor = localStorage.getItem('selectedColor');

if(savedColor) {
  colorPicker.value = savedColor;
  changeColor.style.color = savedColor;
}



colorPicker.addEventListener('input', function() {
const color = this.value;
changeColor.style.color = color;
localStorage.setItem('selectedColor', color);
})