const passwordInput = document.getElementById("passwordInput");
const bars = document.querySelectorAll(".bar");
const strengthText = document.getElementById("strength-text");
const checkBtn = document.getElementById("checkBtn");
const finalResult = document.getElementById("final-result");

// 1. BAR + CHECKLIST
passwordInput?.addEventListener("input", function() {
  let password = passwordInput.value;
  let score = 0;
  if (password.length >= 8) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[!@#$]/.test(password)) score++;
  if (/[a-z]/.test(password) && /[A-Z]/.test(password)) score++;

  bars.forEach(bar => bar.style.backgroundColor = "#e5e0f0");
  if (score === 1) { strengthText.textContent = "Weak"; bars[0].style.backgroundColor = "red"; }
  else if (score === 2) { strengthText.textContent = "Fair"; bars[0].style.backgroundColor = "orange"; bars[1].style.backgroundColor = "orange"; }
  else if (score === 3) { strengthText.textContent = "Good"; bars[0].style.backgroundColor = "#f5b800"; bars[1].style.backgroundColor = "#f5b800"; bars[2].style.backgroundColor = "#f5b800"; }
  else if (score === 4) { strengthText.textContent = "Strong"; bars.forEach(bar => bar.style.backgroundColor = "green"); }
  else { strengthText.textContent = "None"; }

  document.getElementById("rule-length")?.classList.toggle("done", password.length >= 8);
  document.getElementById("rule-number")?.classList.toggle("done", /[0-9]/.test(password));
  document.getElementById("rule-special")?.classList.toggle("done", /[!@#$]/.test(password));
  let common = ["123456", "password", "12345678", "qwerty"];
  document.getElementById("rule-common")?.classList.toggle("done", password.length > 0 && !common.includes(password.toLowerCase()));
});

// 2. BLUE BUTTON
checkBtn?.addEventListener("click", function() {
  let password = passwordInput.value;
  if (password === "") {
    finalResult.textContent = "First write down the password";
    finalResult.style.color = "red";
    return;
  }
  if (password.length >= 8 && /[0-9]/.test(password) && /[!@#$]/.test(password)) {
    finalResult.textContent = "Congratulations, Strong Password!";
    finalResult.style.color = "green";
  } else {
    finalResult.textContent = "Complete the password";
    finalResult.style.color = "red";
  }
});

// 3. HOME / CHECKER / TIPS - Sirf ye wala
document.getElementById("nav-home")?.addEventListener("click", function(e) {
  e.preventDefault();
  document.getElementById("home-section")?.scrollIntoView({ behavior: "smooth" });
});
document.getElementById("nav-checker")?.addEventListener("click", function(e) {
  e.preventDefault();
  document.getElementById("checker-section")?.scrollIntoView({ behavior: "smooth" });
  passwordInput?.focus();
});
document.getElementById("nav-tips")?.addEventListener("click", function(e) {
  e.preventDefault();
  document.getElementById("tips-section")?.scrollIntoView({ behavior: "smooth" });
});
