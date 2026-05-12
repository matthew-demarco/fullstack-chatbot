function sendMessage() {  // Defines sendMessage() 
    const input = document.getElementById("messageInput");     // Finds the textbox(in HTML) and grabs the input
    const message = input.value.trim();       // Input is then trimmed and put into message variable
    const chatBox = document.getElementById("chatBox");      // Finds the chat history container(in HTML)

    if (message === "") {                           // If the message is strictly equal to nothing don't send through
        return;
    }

    // Adds the user message to the webpage
    // This div belongs to the message and user-message class
    chatBox.innerHTML += "<div class='message user-message'><strong>You:</strong> " + message + "</div>";



    fetch("/chat", {                        // Sends request to Flask backend
        method: "POST",                     // Sends data to the server
        headers: {                          // Used for telling Flask, I am sending JSON data
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ message: message })      // Converts JavaScript object into JSON text
    })
    .then(response => response.json())                  // convert Flask response into usable JavaScript object.
    .then(data => {                                     // After backend responds
        chatBox.innerHTML += "<div class='message bot-message'><strong>Bot:</strong> " + data.response + "</div>"; // Adds bot meessage to the webpage
        input.value = "";                   // Empties textbox after sending
    });
}

document.getElementById("messageInput").addEventListener("keydown", function(event) { // Find textbox, listen for keyboard presses when a key is pressed down
    if (event.key === "Enter") {                                                      // If the key was ENTER send message automatically
        sendMessage();
    }
});