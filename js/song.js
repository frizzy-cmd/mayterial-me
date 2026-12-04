var playButton = document.getElementById("play-song-btn");
var song = null;

playButton.addEventListener("click", () => {
    if (!song) {
        song = new Audio("assets/audio/sr.mp3");
    }

    if (song.paused) {
        song.play();
        playButton.textContent = "Pause dat song!";
    } else {
        song.pause();
        playButton.textContent = "Play dat song!";
    }
});

// var, my beloved.