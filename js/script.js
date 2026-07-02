let selectedPlace = "";
let selectedPrice = 0;

// Open Booking Popup
function bookPackage(place, price) {
    selectedPlace = place;
    selectedPrice = price;
    document.getElementById("name").value = "";
document.getElementById("mobile").value = "";
document.getElementById("persons").value = "";
document.getElementById("days").value = "";

    document.getElementById("tourName").innerHTML = place;
    document.getElementById("packagePrice").innerHTML = price;
    document.getElementById("extraCharge").innerHTML = 0;
    document.getElementById("totalAmount").innerHTML = price;

    document.getElementById("days").value = "";
    document.getElementById("bookingModal").style.display = "block";
}

// Close Popup
function closeModal() {
    document.getElementById("bookingModal").style.display = "none";
}

// Calculate Amount
function calculateAmount() {

    let persons = parseInt(document.getElementById("persons").value) || 1;
    let extraDays = parseInt(document.getElementById("days").value) || 0;

    let packagePrice = selectedPrice;
    let extraPerDay = 1000;

    let packageTotal = packagePrice * persons;
    let extraCharge = extraDays * extraPerDay;
    let total = packageTotal + extraCharge;

    document.getElementById("packagePrice").innerHTML = packageTotal;
    document.getElementById("extraCharge").innerHTML = extraCharge;
    document.getElementById("totalAmount").innerHTML = total;
}

// Confirm Booking
function confirmBooking() {

    let name = document.getElementById("name").value;
    let mobile = document.getElementById("mobile").value;
    let persons = document.getElementById("persons").value;
    let days = document.getElementById("days").value || 0;

    if (name === "" || mobile === "" || persons === "") {
        alert("Please fill all details.");
        return;
    }

    let extraCharge = (parseInt(days) || 0) * 1000;
    let total = selectedPrice + extraCharge;

    closeModal();

    alert(
        "🎉 Booking Successful!\n\n" +
        "Destination : " + selectedPlace +
        "\nName : " + name +
        "\nMobile : " + mobile +
        "\nPersons : " + persons +
        "\nExtra Days : " + days +
        "\nExtra Charge : ₹" + extraCharge +
        "\nTotal Amount : ₹" + total +
        "\n\nThank you for booking with Travel Explorer!"
    );
}
function showPackage(place, price, days) {
    document.getElementById("packageTitle").innerHTML = place;
    document.getElementById("packagePriceView").innerHTML = price;
    document.getElementById("packageDays").innerHTML = days;

    document.getElementById("packageModal").style.display = "block";
}

function closePackageModal() {
    document.getElementById("packageModal").style.display = "none";
}
function sendMessage() {
    document.getElementById("successPopup").style.display = "block";
}

function closeSuccessPopup() {
    document.getElementById("successPopup").style.display = "none";
}
function toggleMenu() {
    document.getElementById("navLinks").classList.toggle("show");
}