const themeButton = document.getElementById("theme-button");

themeButton.addEventListener("click", function() {
    
    document.body.classList.toggle("light");

    if (document.body.classList.contains("light")) {
        themeButton.textContent = "Dark";
    } else {
        themeButton.textContent = "Light";
    }

})