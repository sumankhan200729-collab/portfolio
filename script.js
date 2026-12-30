function sendMessage() {
  var name = document.getElementById("name").value;
  document.getElementById("reply").textContent = "Thank you, " + name + "!";
}