const plane = document.querySelector(".airplane");

// load the sound
const sound = new Audio("airplane.mp3");

// when click clack on airplane
plane.addEventListener("click", (event) => {
  event.preventDefault();   // this prevents it from going to the next page too quckly before sound
  sound.play();        

  // waits 3.5 seconds (3500 ms), then goes to the home page
  setTimeout(() => {
    window.location.href = "home.html";
  }, 3500);
});
