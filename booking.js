const params =
new URLSearchParams(window.location.search);

const service =
params.get("service");

document.getElementById("service").value =
service;

function confirmBooking(){

    const name =
    document.getElementById("name").value;

    const phone =
    document.getElementById("phone").value;

    const address =
    document.getElementById("address").value;

    if(name === "" ||
       phone === "" ||
       address === ""){

        alert("Fill all details");

        return;
    }

    document.getElementById("message").innerHTML =

    `
    <br><br>

    <div style="
        background:#334155;
        padding:20px;
        border-radius:10px;
    ">

    <h2 style="color:#38bdf8;">
        Booking Confirmed
    </h2>

    <p>
        Hello ${name},
        your ${service} service has been booked successfully.
    </p>

    <p>
        Technician will contact you on ${phone}.
    </p>

    </div>
    `;

}