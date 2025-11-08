document.addEventListener('DOMContentLoaded', () => {
    // 🎵 Fitur Audio Looping Ambient (Placeholder)
    // const ambientAudio = new Audio('path/to/audio.mp3');
    // ambientAudio.loop = true;
    // document.getElementById('toggle-audio').addEventListener('click', () => {
    //     if (ambientAudio.paused) {
    //         ambientAudio.play();
    //     } else {
    //         ambientAudio.pause();
    //     }
    // });

    // 💡 Efek Parallax dengan JavaScript (lebih dinamis dari CSS)
    // Skrip ini dapat memberikan kontrol pergerakan yang lebih halus 
    // jika Anda ingin elemen latar bergerak dengan kecepatan berbeda (parallax sejati).
    window.addEventListener('scroll', () => {
        const scrolled = window.scrollY;
        
        // Contoh pergerakan elemen latar belakang 
        // Jika Anda ingin mengimplementasikan Parallax yang lebih kompleks (seperti pada result 1.1)
        // const parallaxBg = document.querySelector('.parallax-bg');
        // if (parallaxBg) {
        //     parallaxBg.style.transform = 'translateY(' + scrolled * 0.4 + 'px)'; 
        // }
        
        // Contoh Animasi Scroll untuk Parallax-Content
        const parallaxContent = document.querySelector('.parallax-content');
        if (parallaxContent) {
            parallaxContent.style.opacity = 1 - (scrolled * 0.002); // Teks memudar saat di-scroll
        }
    });
});