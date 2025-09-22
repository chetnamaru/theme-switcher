"use strict";

var divtheme = document.getElementById('theme');
var tgbtn = document.getElementById('btntg');

function applyTheme(theme) {
  if (theme == 'dark') {
    divtheme.classList.add('dark-mode');
    divtheme.classList.remove('light-mode');
  } else {
    divtheme.classList.add('light-mode');
    divtheme.classList.remove('dark-mode');
  }
} //on page load apply stored theme from localStorage


var savedTheme = localStorage.getItem('theme');

if (savedTheme) {
  applyTheme(savedTheme);
} else {
  //default light-mode
  applyTheme('light');
} //toggle theme on button click


tgbtn.addEventListener('click', function () {
  var currtheme = divtheme.classList.contains('dark-mode') ? 'dark' : 'light';
  var newtheme = currtheme === 'dark' ? 'light' : 'dark';
  localStorage.setItem('theme', newtheme); //apply newtheme

  applyTheme(newtheme);
});