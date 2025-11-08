document.addEventListener('DOMContentLoaded', () => {
    const mainArtwork = document.getElementById('mainArtwork');
    const zoomOverlay = document.getElementById('zoomOverlay');
    const zoomedImage = document.getElementById('zoomedImage');

    // 1. Fungsi untuk Membuka Zoom
    mainArtwork.addEventListener('click', () => {
        // Mengatur sumber gambar pada overlay
        zoomedImage.src = mainArtwork.src;
        // Menampilkan overlay
        zoomOverlay.classList.add('active');
        // Mencegah scroll pada body saat overlay aktif
        document.body.style.overflow = 'hidden';
    });

    // 2. Fungsi untuk Menutup Zoom
    zoomOverlay.addEventListener('click', () => {
        // Menyembunyikan overlay
        zoomOverlay.classList.remove('active');
        // Mengizinkan scroll kembali
        document.body.style.overflow = 'auto';
    });
    
    // 3. Optional: Audio Looping Ambient (Jika Anda ingin menyertakan di halaman detail)
    // const ambientAudio = new Audio('path/to/audio-ambient.mp3');
    // ambientAudio.loop = true;
    // ambientAudio.play().catch(error => {
    //     console.log("Audio autoplay diblokir. Harap tambahkan tombol mute/unmute.");
    // });
});