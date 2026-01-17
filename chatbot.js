function chat() {
  let q = document.getElementById("userInput").value.toLowerCase();
  let reply = "❓ Please ask a healthcare related question.";

  if (q.includes("emergency")) {
    reply = "🚑 Emergency services are available 24/7.";
  }
  else if (q.includes("doctor")) {
    reply = "👨‍⚕️ A doctor will contact you after form submission.";
  }
  else if (q.includes("free")) {
    reply = "💚 Yes, basic healthcare support is free.";
  }
  else if (q.includes("volunteer")) {
    reply = "🙋 Volunteers can help patients during emergencies.";
  }

  document.getElementById("botReply").innerText = reply;
}