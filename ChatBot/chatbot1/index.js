document.addEventListener("DOMContentLoaded", () => {
    const inputField = document.getElementById("input");
    inputField.addEventListener("keydown", (e) => {
        if (e.code === "Enter") {
            let input = inputField.value.trim();
            inputField.value = "";
            if (input !== "") {
                output(input);
            }
        }
    });
});

function output(input) {
    const normalized = normalizeInput(input);
    let product = compare(normalized);

    if (!product && normalized.match(/thank/gi)) {
        product = "You're welcome!";
    } else if (!product && normalized.match(/(give|provide|tell)/gi)) {
        product = "Could you clarify what you're asking for?";
    } else if (!product) {
        product = alternative[Math.floor(Math.random() * alternative.length)];
    }

    addChat(input, product);
}

function addChat(input, product) {
    const messagesContainer = document.getElementById("messages");

    // Add user message
    let userDiv = document.createElement("div");
    userDiv.className = "user response";
    userDiv.innerHTML = `<span>${input}</span>`;
    messagesContainer.appendChild(userDiv);

    // Add bot message
    let botDiv = document.createElement("div");
    botDiv.className = "bot response";
    botDiv.innerHTML = `<span>Typing...</span>`;
    messagesContainer.appendChild(botDiv);

    // Scroll to the bottom of the chat
    messagesContainer.scrollTop = messagesContainer.scrollHeight;

    // Simulate bot typing delay
    setTimeout(() => {
        botDiv.querySelector("span").innerText = product;
        textToSpeech(product);
    }, 1000);
} document.addEventListener("DOMContentLoaded", () => {
    const inputField = document.getElementById("input");
    inputField.addEventListener("keydown", (e) => {
        if (e.code === "Enter") {
            let input = inputField.value.trim();
            inputField.value = "";
            if (input !== "") {
                output(input);
            }
        }
    });
});

function output(input) {
    const normalized = normalizeInput(input);
    let product = compare(normalized);

    if (!product && normalized.match(/thank/gi)) {
        product = "You're welcome!";
    } else if (!product && normalized.match(/(give|provide|tell)/gi)) {
        product = "Could you clarify what you're asking for?";
    } else if (!product) {
        product = alternative[Math.floor(Math.random() * alternative.length)];
    }

    addChat(input, product);
}

function addChat(input, product) {
    const messagesContainer = document.getElementById("messages");

    // Add user message
    let userDiv = document.createElement("div");
    userDiv.className = "user response";
    userDiv.innerHTML = `<span>${input}</span>`;
    messagesContainer.appendChild(userDiv);

    // Add bot message
    let botDiv = document.createElement("div");
    botDiv.className = "bot response";
    botDiv.innerHTML = `<span>Typing...</span>`;
    messagesContainer.appendChild(botDiv);

    // Scroll to the bottom of the chat
    messagesContainer.scrollTop = messagesContainer.scrollHeight;

    // Simulate bot typing delay
    setTimeout(() => {
        botDiv.querySelector("span").innerText = product;
        textToSpeech(product);
    }, 1000);
}