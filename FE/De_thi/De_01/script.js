const form = document.querySelector("#contactForm");

form.addEventListener("submit", function(event){
    let name = document.getElementById("name").value.trim();
    let people = document.getElementById("people").value.trim();
    let date = document.getElementById("date").value;
    let message = document.getElementById("message").value.trim();

    if(name === "" || people === "" || date === "" || message === ""){
        event.preventDefault();
        alert("Vui long nhap day du thong tin");
        return;
    }

    if(isNaN(people)){
        event.preventDefault()
        alert("So luong phai la 1 con so");
        return;
    }

    alert("Gui thanh cong");
})