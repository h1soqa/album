document.addEventListener('DOMContentLoaded', init);


function init() {
    window.localStorage.removeItem('konfettiShowed');
    
    const correctOrder = ["clip2", "clip1", "clip3"];

    const photosBank = document.querySelector('#photosBank');
    const result = document.querySelector('#resultField');
    const checkBtn = document.querySelector('#check-btn');
    const album = document.querySelector('#album');
    
    // if (!result)
    //     return;

    new Sortable(photosBank, {
        group: "photos",
        animation: 150,
        scroll: true,
        forceFallback: true,
        forceAutoScrollFallback: true,
        scrollSensitivity: 80,
        scrollSpeed: 15,
        bubbleScroll: true,
    });

    document.querySelectorAll(".slot-content").forEach((slotContent) => {
        new Sortable(slotContent, {
            group: "photos",
            animation: 150,
            scroll: true,
            forceFallback: true,
            forceAutoScrollFallback: true,
            scrollSensitivity: 80,
            scrollSpeed: 15,
            bubbleScroll: true,
        
            onAdd(event) {
                const targetSlot = event.to;
                const draggedPhoto = event.item;
            
                const photos = targetSlot.querySelectorAll(".photo");

                if (photos.length > 1) {
                    const existingPhoto = [...photos].find(photos => photos !== draggedPhoto);
            
                    const sourceContainer = event.from;
        
                    sourceContainer.appendChild(existingPhoto);
                }

                if (isAllSlotsFilled()) {
                    document.body.classList.add('game-over');
                }
                    
            }
        });
    });

    checkBtn.addEventListener("click", () => {
        if (!isAllSlotsFilled()) {
            result.textContent = "Надо заполнить весь альбом!";
            return;
        }

        check();
    });
}

function isAllSlotsFilled() {
    const slots = document.querySelectorAll(".slot");
        
    const playerOrder = [...slots].map((slot) => {
        const card = slot.querySelector(".clip");
        return card ? card.dataset.id : null;
    });
    
    if (playerOrder.includes(null)) {
        return false;
    }

    return true;
}

function check() {
    const result = document.querySelector('#resultField');
    const slots = document.querySelectorAll(".slot");
        
    let score = 0;
    
    slots.forEach((slot, index) => {
        const clip = slot.querySelector(".clip");
        
        slot.classList.remove("correct", "wrong");

        if (!clip) {
            slot.classList.add("wrong");
            return;
        }
    
        if (clip.dataset.id == index + 1) {
            slot.classList.add("correct");
            score++;
        } else {
            slot.classList.add("wrong");
        }
    });
    
    result.textContent = `Результат: ${score} / ${slots.length}`;

    if (score === slots.length && !localStorage.getItem('konfettiShowed')) {
        showConfetti();
        localStorage.setItem('konfettiShowed', 'y');
    }        
}

function showConfetti() {
    const end = Date.now() + 3 * 1000;

    (function frame() {
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
      });
    
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
      });
    
      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    })();
}


