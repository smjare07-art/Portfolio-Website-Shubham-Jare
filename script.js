document.querySelector("form").addEventListener("submit", async (e) => {
    e.preventDefault();

    const name = document.querySelector("#name").value;
    const email = document.querySelector("#email").value;
    const message = document.querySelector("#message").value;

    try {
        const res = await fetch("http://localhost:5000/api/contact", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ name, email, message }),
        });

        const data = await res.json();
        if (data.success) {
            alert("Message sent ✅");
            e.target.reset();
        } else {
            alert("Failed to send ❌");
        }
    } catch (err) {
        console.error(err);
        alert("Error connecting to server");
    }
});
