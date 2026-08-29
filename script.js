const connectBtn = document.getElementById("connectBtn");
const contactPopup = document.getElementById("contactPopup");
const closePopup = document.getElementById("closePopup");


// Open contact popup
connectBtn.addEventListener("click", function () {
    contactPopup.classList.add("active");
});


// Close popup
closePopup.addEventListener("click", function () {
    contactPopup.classList.remove("active");
});


// Close when clicking outside the popup
contactPopup.addEventListener("click", function (event) {

    if (event.target === contactPopup) {
        contactPopup.classList.remove("active");
    }

});


// Close using ESC key
document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {
        contactPopup.classList.remove("active");
    }

});