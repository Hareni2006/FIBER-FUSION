const chatWindow = document.getElementById("chatWindow");

function sendMessage() {
    const input = document.getElementById("chatInput");
    const msg = input.value.trim();
    if(!msg) return;

    const userMsg = document.createElement("div");
    userMsg.className = "chat-msg user";
    userMsg.innerHTML = `<b>You:</b> ${msg}`;
    chatWindow.appendChild(userMsg);

    input.value = "";

    // AI responses
    const aiMsg = document.createElement("div");
    aiMsg.className = "chat-msg ai";

    const text = msg.toLowerCase();

    if(text.includes("recommend")){
        const options = [
            "Try this royal silk saree with floral design! 🌸",
            "Bright cotton saree looks perfect for casual events! 😎",
            "A silk-bordered saree would give you a classic look! 👑"
        ];
        aiMsg.innerHTML = `<b>AI:</b> ${options[Math.floor(Math.random()*options.length)]}`;
    } else if(text.includes("hi") || text.includes("hello")){
        aiMsg.innerHTML = "<b>AI:</b> Hello! I'm here to help you find your perfect saree 😄";
    } else {
        aiMsg.innerHTML = "<b>AI:</b> I didn't get that. Try 'recommend saree' 😉";
    }

    chatWindow.appendChild(aiMsg);
    chatWindow.scrollTop = chatWindow.scrollHeight;
}