/*document.addEventListener("DOMContentLoaded", function () {
    // Gestion des menus déroulants avec un effet de transition fluide
    document.querySelectorAll(".dropdown").forEach(dropdown => {
        let menu = dropdown.querySelector(".dropdown-menu");

        dropdown.addEventListener("mouseenter", () => {
            menu.style.opacity = "1";
            menu.style.transform = "translateY(0)";
            menu.style.visibility = "visible";
        });

        dropdown.addEventListener("mouseleave", () => {
            menu.style.opacity = "0";
            menu.style.transform = "translateY(-10px)";
            menu.style.visibility = "hidden";
        });
    });

    // Gestion de la vidéo : S'assurer qu'elle ne se met pas en pause par accident
    let video = document.querySelector(".video-background video");

    video.addEventListener("pause", () => {
        setTimeout(() => {
            if (video.paused) {
                video.play();
            }
        }, 1000);
    });

    // Effet de changement de couleur sur la navbar au scroll
    const navbar = document.querySelector(".navbar");

    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            navbar.style.backgroundColor = "rgba(255, 255, 255, 0.9)";
            navbar.style.boxShadow = "0 4px 10px rgba(0, 0, 0, 0.2)";
        } else {
            navbar.style.backgroundColor = "rgba(255, 255, 255, 0.3)";
            navbar.style.boxShadow = "none";
        }
    });
});*/

/*document.addEventListener("DOMContentLoaded", function () {
    // Gestion des sous-menus pour une transition fluide
    document.querySelectorAll(".dropdown").forEach(dropdown => {
        let menu = dropdown.querySelector(".dropdown-menu");

        dropdown.addEventListener("mouseenter", () => {
            menu.style.display = "block";
        });

        dropdown.addEventListener("mouseleave", () => {
            menu.style.display = "none";
        });
    });
});*/

// Dropdown hover effect for accessibility
document.querySelectorAll('.dropdown').forEach(dropdown => {
    dropdown.addEventListener('mouseenter', () => {
        const menu = dropdown.querySelector('.dropdown-menu');
        if (menu) {
            menu.style.display = 'block';
        }
    });

    dropdown.addEventListener('mouseleave', () => {
        const menu = dropdown.querySelector('.dropdown-menu');
        if (menu) {
            menu.style.display = 'none';
        }
    });
});
