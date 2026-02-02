//================================
let nmber = document.getElementById("nmber");
let loginPage = document.getElementById("loginPage");
let pin = document.getElementById("pin");
let loginBtn = document.getElementById("loginBtn");
let errorAl = document.getElementById("errorAl");
let addPage = document.getElementById("addPage");

loginBtn.addEventListener("click", () => {
  if (nmber.value == "1234" || pin.value == "1234") {
    loginPage.style.display = "none";
    addPage.style.display = "block";
  } else if (nmber.value == "" || pin.value == "") {
    errorAl.style.display = "block";
  } else {
    errorAl.style.display = "block";
  }
});


 //================================
 let secNmber = document.getElementById("secNmber")
let secPin = document.getElementById("secPin")
let secBtn = document.getElementById("secBtn")
let secsucses = document.getElementById("secsucses")