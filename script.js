function checkStrength() {
    const password = document.getElementById("password").value;
    const strengthText = document.getElementById("strength");
    const progress = document.getElementById("progress");

    let score = 0;

    if (password.length >= 8) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;

    if (score === 0) {
        strengthText.innerText = "Very Weak";
        progress.style.width = "25%";
        progress.style.background = "red";
    } 
    else if (score === 1) {
        strengthText.innerText = "Weak";
        progress.style.width = "40%";
        progress.style.background = "orange";
    } 
    else if (score === 2) {
        strengthText.innerText = "Medium";
        progress.style.width = "60%";
        progress.style.background = "yellow";
    } 
    else if (score === 3) {
        strengthText.innerText = "Strong";
        progress.style.width = "80%";
        progress.style.background = "lightgreen";
    } 
    else {
        strengthText.innerText = "Very Strong";
        progress.style.width = "100%";
        progress.style.background = "green";
    }
}
