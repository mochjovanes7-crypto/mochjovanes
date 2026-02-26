function login() {
    var user = document.getElementById("username").value;
    var pass = document.getElementById("password").value;

    if(user === "admin" && pass === "1234") {
        document.getElementById("loginPage").style.display = "none";
        document.getElementById("mainContent").style.display = "block";
    } else {
        alert("Username atau Password salah!");
    }
}

function logout() {
    document.getElementById("mainContent").style.display = "none";
    document.getElementById("loginPage").style.display = "flex";
}

// Animasi skill
window.addEventListener("scroll", function() {
    let skills = document.getElementById("skills");
    let position = skills.getBoundingClientRect().top;
    let screenHeight = window.innerHeight;

    if(position < screenHeight - 100) {
        document.querySelectorAll(".progress-bar").forEach(bar => {
            bar.style.width = bar.getAttribute("data-width");
        });
    }
});

function kirimPesan(e) {
    e.preventDefault();
    alert("Pesan berhasil dikirim!");
}