document.querySelector("form").addEventListener("submit", function(event) {
    event.preventDefault(); // Stop form from submitting

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name) {
        alert("Please enter your name");
        return;
    }
    if (!email || !/\S+@\S+\.\S+/.test(email)) {
        alert("Please enter a valid email");
        return;
    }
    if (!message) {
        alert("Please enter your message");
        return;
    }

    alert("Form submitted successfully!");
    // You can now send data to server or reset the form
    document.querySelector("form").reset();
});
