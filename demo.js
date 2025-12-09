
// type animation
const typed = new Typed('.multiple-text', {
    strings: ['Full Stack Web Developer', 'Photoshop Designer'],
    typeSpeed: 100,
    backSpeed: 100,
    backDelay: 1000,
    loop: true
});


ScrollReveal({
    reset: true,
    distance: '70px',
    duration: 2000,
    delay: 100,
});
ScrollReveal().reveal('.contacts,.skills-container, .Certificate-Animation,.Certificate-image', { origin: 'bottom' });
ScrollReveal().reveal(', .btn, .main-image1 img', { origin: 'left' });
ScrollReveal().reveal('.main-contant h2, .my-skills', { origin: 'top' });
ScrollReveal().reveal(' .main-conant h3, .main-contant p,.social-icons ', { origin: 'right' });



document.getElementById("waForm").addEventListener("submit", function (e) {
    e.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let message = document.getElementById("message").value.trim();
    let phone = document.getElementById("phone").value.trim();

    let number = "+919751826155"; // Example: 919876543210

    if (name === "" || message === "") {
        alert("Please enter your name and message.");
        return;
    }

    let finalMessage =
        "Hello,%0A" +
        "My Name: " + name + "%0A" +
        "Email: " + email + "%0A" +
        "Number:" + phone + "%0A"+
        "Message: " + message;

    let whatsappURL = "https://wa.me/" + number + "?text=" + finalMessage;

    window.open(whatsappURL, "_blank");
});

const phone = document.getElementById("phone");

phone.addEventListener("focus", () => {
    if (!phone.value.startsWith("+91")) {
        phone.value = "+91 ";
    }
});

phone.addEventListener("input", () => {
    if (!phone.value.startsWith("+91")) {
        phone.value = "+91 " + phone.value.replace(/[^0-9]/g, "");
        
    }
});



// Email js


document.getElementById("contactForm").addEventListener("submit", function(event) {
        event.preventDefault();

        const params = {
            user_name: document.getElementById("names").value,
            user_email: document.getElementById("emails").value,
            user_message: document.getElementById("messages").value
        };


        emailjs.send("service_3npshal", "template_3pwtqjm", params)

            .then(function(response) {
                alert("Message Sent Successfully!");
                document.getElementById("contactForm").reset();
            }, function(error) {
                alert("Failed to send message. Try again!");
                console.log(error);
            });

    });












