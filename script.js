// DATA BERITA
const beritaData = [
    "Pendaftaran Siswa Baru Tahun Ajaran 2026",
    "SMA Harapan Bangsa Juara Olimpiade Nasional",
    "Kegiatan Study Tour Kelas XII"
];

const beritaContainer = document.getElementById("berita");

beritaData.forEach(text => {
    const div = document.createElement("div");
    div.className = "berita";
    div.innerText = text;
    beritaContainer.appendChild(div);
});

// SCROLL ANIMATION
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
});

document.querySelectorAll(".animate").forEach(el => {
    observer.observe(el);
});