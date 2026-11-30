// coding implementation
const form = document.querySelector(".frmregister");

form.addEventListener("submit", function(event){
    let fullname = document.getElementById("fullname").value.trim();
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value.trim();
    let age = document.getElementById("age").value.trim();

    if(fullname === "" || email === "" || password === "" || age === ""){
        event.preventDefault();
        alert("Vui long nhap day du thong tin");
        return;
    }

    let emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(!emailRegex.test(email)){
        event.preventDefault();
        alert("Email khong hop le");
        return;
    }

    let passRegex = /^\S{6,}$/;
    if(!passRegex.test(password)){
        event.preventDefault();
        alert("Mat khau phai nhieu hon 6 ky tu");
        return;
    }

    if(Number(age) < 16 || isNaN(age)){
        event.preventDefault();
        alert("Tuoi phai tu 16 tro len");
        return;
    }
    alert("Gui thanh cong");
})
// end coding implementation
