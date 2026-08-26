console.log("RSVP JS IS WORKING");

const rsvpForm = document.getElementById("rsvpForm");

rsvpForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("fullName").value;
    const email = document.getElementById("email").value;
    const phone = document.getElementById("phone").value;

    const attendanceOption = document.querySelector(
        'input[name="attendance"]:checked'
    );

    const attendance = attendanceOption
        ? attendanceOption.value
        : "";

    const guests = document.getElementById("guests").value;
    const meal = document.getElementById("meal").value;
    const requests = document.getElementById("requests").value;

    const rsvpData = {
        name: name,
        email: email,
        phone: phone,
        attendance: attendance,
        guests: guests,
        meal: meal,
        requests: requests
    };

    console.log("RSVP DATA:", rsvpData);

    fetch(
        "https://script.google.com/macros/s/AKfycby9C7BJtUBI7g25CZ2jDLMbx8i4_lv11UvUHH4ro2qIrYmZYWMM2AU33BD5aTJNmONr/exec",
        {
            method: "POST",
            body: JSON.stringify(rsvpData)
        }
    )
        .then(function (response) {
            return response.json();
        })
        .then(function (data) {
            console.log("Google Sheets:", data);

            if (data.success) {
                const rsvpMessage =
                    document.getElementById("rsvpMessage");

                const qrConfirmation =
                    document.getElementById("qrConfirmation");

                const confirmationId =
                    document.getElementById("confirmationId");

                const qrCode =
                    document.getElementById("qrcode");

                rsvpMessage.textContent =
                    "Thank you! Your RSVP has been received.";

                confirmationId.textContent =
                    data.confirmationId;

                qrCode.innerHTML = "";

                if (typeof QRCode !== "undefined") {
                    new QRCode(qrCode, {
                        text: data.confirmationId,
                        width: 200,
                        height: 200
                    });

                    qrConfirmation.style.display = "block";
                } else {
                    console.error(
                        "QR Code library was not loaded."
                    );
                }
            }
        })
        .catch(function (error) {
            console.error(
                "Error sending RSVP:",
                error
            );
        });
});