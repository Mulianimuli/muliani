document.addEventListener('DOMContentLoaded', () => {
    const filterDropdown = document.getElementById('filter-media');
    const artworkCards = document.querySelectorAll('.artwork-card');

    filterDropdown.addEventListener('change', (event) => {
        const selectedCategory = event.target.value;
        
        artworkCards.forEach(card => {
            const cardCategory = card.getAttribute('data-category');
            
            // Logika Pemfilteran
            if (selectedCategory === 'all' || cardCategory === selectedCategory) {
                // Tampilkan kartu
                card.style.display = 'block'; 
                setTimeout(() => {
                    card.classList.remove('hidden');
                }, 10); // Memberi sedikit delay agar transisi CSS bekerja
            } else {
                // Sembunyikan kartu
                card.classList.add('hidden');
                setTimeout(() => {
                    card.style.display = 'none'; // Sembunyikan sepenuhnya setelah transisi
                }, 300); // Harus sesuai dengan durasi transisi di CSS (0.3s)
            }
        });
    });
    
    // Inisiasi filter saat halaman dimuat (untuk memastikan semua terlihat jika default 'all')
    filterDropdown.dispatchEvent(new Event('change'));
});