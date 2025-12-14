document.getElementById("lostForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const contact = document.getElementById("contact").value;
    const description = document.getElementById("description").value;

    if (name && contact && description) {
        alert(
            "Lost item submitted successfully!\n\n" +
            "Name: " + name + "\n" +
            "Contact: " + contact + "\n" +
            "Item: " + description
        );

        // Reset form
        document.getElementById("lostForm").reset();
    }
});
