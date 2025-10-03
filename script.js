const buttons = document.querySelectorAll(".drum");

buttons.forEach(button => {
  button.addEventListener("click", () => {
    playSound(button.dataset.sound);
  });
});

document.addEventListener("keydown", (e) => {
  let keyMap = {
    "a": "kick",
    "s": "snare",
    "d": "hihat",
    "f": "tom",
    "j": "crash",
    "k": "ride"
  };

  if (keyMap[e.key]) {
    playSound(keyMap[e.key]);
  }
});

function playSound(name) {
  let audio = new Audio(`assets/sounds/${name}.mp3`);
  audio.play();
}
