function updateTime() {
  const timeElement = document.getElementById("currentTime");
  timeElement.textContent = Date.now();
}

// Set time on load
updateTime();

// Optionally update every second
setInterval(updateTime, 1000);
