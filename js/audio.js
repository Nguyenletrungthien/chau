function playMusic() {
  var myAudio = document.getElementById('playAudio');
  if (!myAudio) return;

  if (myAudio.duration > 0 && !myAudio.paused) {
    // đang phát → không làm gì
  } else {
    myAudio.play().catch(function(err){
      console.log("Không phát được nhạc:", err);
    });
  }
}

document.body.addEventListener("click", function () {
  playMusic();
}, { once: true });