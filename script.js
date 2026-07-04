document.addEventListener("DOMContentLoaded", () => {
    const slides = document.querySelectorAll(".slide");
    const btnPrev = document.getElementById("btnPrev");
    const btnNext = document.getElementById("btnNext");
    const slideCounter = document.getElementById("slideCounter");
    const progressBar = document.getElementById("progressBar");
    
    let currentSlide = 0;
    const totalSlides = slides.length;

    function updatePresentation() {
        // Ocultar todas las slides
        slides.forEach((slide, index) => {
            slide.classList.remove("active");
            if(index === currentSlide) {
                slide.classList.add("active");
            }
        });

        // Actualizar contador y barra
        slideCounter.textContent = `${currentSlide + 1} / ${totalSlides}`;
        const progressPercentage = ((currentSlide + 1) / totalSlides) * 100;
        progressBar.style.width = `${progressPercentage}%`;

        // Estado de botones
        btnPrev.disabled = currentSlide === 0;
        
        if (currentSlide === totalSlides - 1) {
            btnNext.disabled = true;
        } else {
            btnNext.disabled = false;
        }
    }

    // Eventos de botones
    btnNext.addEventListener("click", () => {
        if (currentSlide < totalSlides - 1) {
            currentSlide++;
            updatePresentation();
        }
    });

    btnPrev.addEventListener("click", () => {
        if (currentSlide > 0) {
            currentSlide--;
            updatePresentation();
        }
    });

    // Navegación con teclado (Flechas)
    document.addEventListener("keydown", (e) => {
        if (e.key === "ArrowRight" || e.key === "Space") {
            if (currentSlide < totalSlides - 1) {
                currentSlide++;
                updatePresentation();
            }
        } else if (e.key === "ArrowLeft") {
            if (currentSlide > 0) {
                currentSlide--;
                updatePresentation();
            }
        }
    });

    // Inicializar
    updatePresentation();
});