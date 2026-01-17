document.getElementById("supportForm").addEventListener("submit", function(e) {
  e.preventDefault();

  let name = document.getElementById("name").value;
  let type = document.getElementById("type").value;

  document.getElementById("response").innerHTML =
    "✅ Thank you <b>" + name + "</b><br>" +
    "Your request for <b>" + type + "</b> has been received.<br>" +
    "Our healthcare team will contact you soon.";
});