
const chatForm = document.getElementById("chatForm");
const userInput = document.getElementById("userInput");
const messages = document.getElementById("messages");
const welcome = document.getElementById("welcome");
const newChat = document.getElementById("newChat");
const themeBtn = document.getElementById("themeBtn");
const sendBtn = document.getElementById("sendBtn");

function addMessage(text, sender) {
  const message = document.createElement("div");
  message.className = `message ${sender}`;

  const avatar = document.createElement("div");
  avatar.className = "message-avatar";
  avatar.textContent = sender === "user" ? "U" : "☾";

  const content = document.createElement("div");
  content.className = "message-content";
  content.textContent = text;

  message.append(avatar, content);
  messages.appendChild(message);

  message.scrollIntoView({ behavior: "smooth", block: "end" });
}

function getDemoReply(question) {
  const q = question.toLowerCase();

  if (q.includes("salom") || q.includes("hello") || q.includes("hi")) {
    return "Salom! ✨ Welcome to LUNA AI. Bugun senga qanday yordam bera olaman?";
  }

  if (q.includes("english") || q.includes("ingliz")) {
    return "English o‘rganish uchun har kuni oz-ozdan mashq qil! 📚\n\n1. 10 ta yangi so‘z o‘rgan.\n2. Inglizcha video ko‘r.\n3. Har kuni 5 ta gap tuz.\n4. Speaking mashq qil.";
  }

  if (q.includes("javascript") || q.includes("coding") || q.includes("kod")) {
    return "Coding is amazing! 💻\n\nJavaScript o‘rganishni quyidagilardan boshlashing mumkin:\n\n1. Variables\n2. Data types\n3. Functions\n4. Arrays\n5. Objects\n6. DOM manipulation";
  }

  if (q.includes("idea") || q.includes("g'oya") || q.includes("loyiha")) {
    return "Here are some creative project ideas! ✨\n\n1. Personal Portfolio\n2. AI Chatbot\n3. K-Drama Website\n4. Online Bookstore\n5. Music Player\n6. Travel Planner";
  }

  return "Savoling juda qiziq! 🌙\n\nHozir men demo rejimida ishlayapman. Haqiqiy AI javoblarini olish uchun keyingi bosqichda AI API ulaymiz!";
}

function showTyping() {
  const typing = document.createElement("div");
  typing.className = "typing";
  typing.id = "typing";
  typing.textContent = "☾ Luna is thinking...";
  messages.appendChild(typing);
  typing.scrollIntoView({ behavior: "smooth" });
}

function sendMessage(text) {
  const question = text.trim();

  if (!question) return;

  welcome.style.display = "none";
  addMessage(question, "user");

  userInput.value = "";
  userInput.style.height = "28px";
  sendBtn.disabled = true;
  showTyping();

  setTimeout(() => {
    document.getElementById("typing")?.remove();

    const reply = getDemoReply(question);
    addMessage(reply, "bot");

    sendBtn.disabled = false;
    userInput.focus();
  }, 900);
}

chatForm.addEventListener("submit", (e) => {
  e.preventDefault();
  sendMessage(userInput.value);
});

userInput.addEventListener("input", () => {
  userInput.style.height = "28px";
  userInput.style.height = Math.min(userInput.scrollHeight, 130) + "px";
});

userInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && !e.shiftKey) {
    e.preventDefault();
    chatForm.requestSubmit();
  }
});

document.querySelectorAll(".suggestion").forEach(button => {
  button.addEventListener("click", () => {
    sendMessage(button.dataset.prompt);
  });
});

newChat.addEventListener("click", () => {
  messages.innerHTML = "";
  welcome.style.display = "block";
  userInput.value = "";
  userInput.focus();
});

themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("light");

  themeBtn.textContent = document.body.classList.contains("light")
    ? "☾"
    : "☼";
});
