document.addEventListener('DOMContentLoaded', () => {
    const modal = document.getElementById("modal");
    const modalVideo = document.getElementById("modal-video");
    const closeModal = document.getElementById("close-modal");

    document.querySelectorAll(".photo").forEach((photo) => {
        photo.addEventListener("click", () => {
            const card = photo.querySelector('.clip');
            const videoSrc = card.dataset.video;

            modalVideo.src = videoSrc;

            modal.classList.remove("hidden");

            modalVideo.play();
        });
    });

    closeModal.addEventListener("click", () => {
        modal.classList.add("hidden");
        modalVideo.pause();
        modalVideo.currentTime = 0;
    });

    modal.addEventListener("click", (event) => {
        if (event.target === modal) {
            modal.classList.add("hidden");
            modalVideo.pause();
            modalVideo.currentTime = 0;
        }
    });
});