// Feature A: Movie swap (starting code)

// Get the page elements we need by their ids
var title = document.getElementById("title");
var message = document.getElementById("message");
var button1 = document.getElementById("action1");
var button2 = document.getElementById("action2");

// State variable: 0 = no movie picked, 1 = Moonrise, 2 = Starlight
var selectedMovie = 0;

// Update the #message text based on the state variable
function updateMessage() {
  if (selectedMovie === 0) {
    message.textContent = "Pick a movie";
  } else if (selectedMovie === 1) {
    message.textContent = "Now showing";
  } else {
    message.textContent = "Late show!";
  }
}

// Action 1: switch to the other movie
function showMovie() {
  if (selectedMovie === 1) {
    selectedMovie = 2;
    title.textContent = "Starlight";
  } else {
    // First click (or after reset) shows Moonrise
    selectedMovie = 1;
    title.textContent = "Moonrise";
  }
  updateMessage();
}

// Action 2: go back to the starting screen
function resetMovie() {
  selectedMovie = 0;
  title.textContent = "Coming soon";
  updateMessage();
}

// Connect the buttons to the functions
button1.addEventListener("click", showMovie);
button2.addEventListener("click", resetMovie);

// Set the starting screen when the page loads
resetMovie();
