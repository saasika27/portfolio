// 1. Welcome message on the About Me page
function welcomeMessage() {
  alert("Hello! Welcome to Saasika's B.Tech IT Portfolio.");
}

// 2. Copy email address to clipboard
function copyEmail() {
  const email = "saasika@example.com";
  navigator.clipboard.writeText(email);
  alert("Email copied: " + email);
}

// 3. Show a tip when a skill badge is clicked
function showSkillInfo(skillName) {
  document.getElementById("skill-note").innerText = "You selected: " + skillName + " — One of Saasika's core technical skills!";
}

// 4. Show project details on the Projects page
function projectDetails(projectName) {
  alert("Project: " + projectName + "\nBuilt by Saasika (B.Tech IT).");
}
