function sendMessage(){

let input = document.getElementById("userInput").value.toLowerCase();
let chatbox = document.getElementById("chatbox");

chatbox.innerHTML += "<div class='user'><b>You:</b> " + input + "</div>";

let reply = "Sorry, I don't understand.";

if(input.includes("hi") || input.includes("hello")){
reply = "Hello! How can I help you?";
}

else if(input.includes("how are you")){
reply = "I am fine! Thanks for asking.";
}

else if(input.includes("javascript")){
reply = "JavaScript is a programming language used to build interactive websites.";
}

else if(input.includes("ai")){
reply = "AI means Artificial Intelligence, which allows machines to think and learn.";
}

chatbox.innerHTML += "<div class='bot'><b>AI:</b> " + reply + "</div>";

document.getElementById("userInput").value = "";

}