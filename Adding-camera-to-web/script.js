const cameraFeed = document.getElementById("cameraFeed");
const giftButton = document.getElementById("gift-button");
const gift = document.getElementById("gift");
const loveIcon = document.getElementById("love-icon");
const catIcon = document.getElementById("cat-icon");

giftButton.addEventListener("click", () => {
  gift.textContent = "You're ቆንጆ!";
  loveIcon.textContent = "😹";
  catIcon.textContent = "❤️";
  giftButton.style.fontSize = "5rem";
});

navigator.mediaDevices
  .getUserMedia({ video: true })
  .then((stream) => {
    cameraFeed.srcObject = stream;
  })
  .catch((error) => {
    console.error("Unable to access your camera.", error);
    window.alert("Something went wrong.");
  });
