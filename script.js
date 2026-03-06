// seleciona as pupilas
const leftPupil = document.querySelector(".eye.left .pupil");
const rightPupil = document.querySelector(".eye.right .pupil");

document.addEventListener("mousemove", (e) => {
    // função para mover a pupila dentro do olho
    function movePupil(eye, pupil) {
        const rect = eye.getBoundingClientRect();
        const eyeCenterX = rect.left + rect.width / 2;
        const eyeCenterY = rect.top + rect.height / 2;

        // distância máxima que a pupila pode se mover
        const maxDist = 20;

        // calcula diferença do mouse para o centro do olho
        const dx = e.clientX - eyeCenterX;
        const dy = e.clientY - eyeCenterY;

        // ângulo e distância limitada
        const angle = Math.atan2(dy, dx);
        const distance = Math.min(maxDist, Math.hypot(dx, dy));

        // move a pupila
        pupil.style.transform = `translate(${Math.cos(angle) * distance}px, ${Math.sin(angle) * distance}px)`;
    }

    const leftEye = document.querySelector(".eye.left");
    const rightEye = document.querySelector(".eye.right");

    movePupil(leftEye, leftPupil);
    movePupil(rightEye, rightPupil);
});