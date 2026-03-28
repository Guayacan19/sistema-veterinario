// =========================
// LOGIN
// =========================
if (document.getElementById("loginForm")) {

    document.getElementById("loginForm").addEventListener("submit", function(e) {
        e.preventDefault();

        const usuario = document.getElementById("usuario").value.trim();
        const password = document.getElementById("password").value.trim();

        const errorUsuario = document.getElementById("errorUsuario");
        const errorPassword = document.getElementById("errorPassword");

        let valido = true;

        errorUsuario.style.display = "none";
        errorPassword.style.display = "none";

        if (usuario === "") {
            errorUsuario.style.display = "block";
            valido = false;
        }

        if (password === "") {
            errorPassword.style.display = "block";
            valido = false;
        }

        if (valido) {
            if (usuario === "admin" && password === "1234") {
                window.location.href = "dashboard.html";
            } else {
                alert("Credenciales incorrectas");
            }
        }
    });

}