document.addEventListener("DOMContentLoaded", function () {
    const allBoxes = document.querySelectorAll(".videoBoxAll");

    allBoxes.forEach((box) => {
        const video = box.querySelector("video");
        const playBtn = box.querySelector(".videoBoxPlayBtn");

        video.controls = false;

        playBtn.addEventListener("click", () => {
            playVideo(video, box);
        });

        video.addEventListener("click", () => {
            if (video.paused) {
                playVideo(video, box);
            } else {
                pauseVideo(video, box);
            }
        });

        function playVideo(currentVideo, currentBox) {
            // pause all others
            allBoxes.forEach((otherBox) => {
                const otherVideo = otherBox.querySelector("video");
                if (otherVideo !== currentVideo) {
                    otherVideo.pause();
                    otherVideo.controls = false;
                    otherBox.classList.remove("playing");
                }
            });

            currentVideo.play();
            currentVideo.controls = true;
            currentBox.classList.add("playing");
        }

        function pauseVideo(currentVideo, currentBox) {
            currentVideo.pause();
            currentVideo.controls = false;
            currentBox.classList.remove("playing");
        }

        video.addEventListener("pause", () => {
            video.controls = false;
            box.classList.remove("playing");
        });

        video.addEventListener("ended", () => {
            video.controls = false;
            box.classList.remove("playing");
        });
    });
});