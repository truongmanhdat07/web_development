const form = document.querySelector("#commentForm");

form.addEventListener("submit", function(event){
    let email = document.getElementById("email").value.trim();
    let comment = document.getElementById("comment").value.trim();
    let rating = document.getElementById("rating").value.trim();

    if(email === "" || comment === "" || rating === ""){
        event.preventDefault();
        alert("Vui long nhap day du thong tin");
        return;
    }

    let emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(!emailRegex.test(email)){
        event.preventDefault();
        alert("Vui long nhap dung dinh dang email");
        return;
    }

    if(isNaN(rating) || Number(rating) < 1 || Number(rating) > 5){
        event.preventDefault();
        alert("Rating phai la 1 so");
        return;
    }

    alert("Gui form thanh cong");
})