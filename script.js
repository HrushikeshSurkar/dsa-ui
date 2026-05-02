// --- 1. Navigation Logic ---
const navItems = document.querySelectorAll('.nav-item');
const pages = document.querySelectorAll('.view-page');

navItems.forEach(item => {
  item.addEventListener('click', () => {
    const targetId = item.getAttribute('data-page');

    // Toggle Active Class for Buttons
    navItems.forEach(btn => btn.classList.remove('active'));
    item.classList.add('active');

    // Toggle Visibility for Pages
    pages.forEach(page => page.classList.add('hidden'));
    document.getElementById(targetId).classList.remove('hidden');
  });
});

// --- 2. Frequency Counter Logic ---
const calculateBtn = document.getElementById('freq-btn');

calculateBtn.addEventListener('click', () => {
  const inputVal = document.getElementById('freq-input').value;
  const outputArea = document.getElementById('freq-output');

  let frequencyMap = {};

  // Level 1: Counting characters
  for (let char of inputVal) {
    // If it exists, add 1. If not, set it to 1.
    frequencyMap[char] = (frequencyMap[char] || 0) + 1;
  }

  // Display formatted output
  outputArea.value = JSON.stringify(frequencyMap, null, 2);
});