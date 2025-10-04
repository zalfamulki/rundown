const rundownList = [
    {
        time: "10:00",
        title: "menuju lokasi pertama Photobooth",
        icon: "🏍️",
        desc: "Perjalanan dimulai dengan semangat rasa sayang dan tekad."
    },
    {
        time: "11:00",
        title: "tiba di lokasi pertama Photobooth",
        icon: "📸",
        desc: "Abadikan momen bahagia kita bersama."
    },
    {
        time: "12:00",
        title: "istirahat & makan siang",
        icon: "🍱",
        desc: "Nikmati waktu istirahat dan makan bersama."
    },
    {
        time: "12:30",
        title: "menuju lokasi kedua cafe favorit kita 48 island",
        icon: "🏍️",
        desc: "Lanjutkan perjalanan menuju tempat spesial kita dengan rindu yang tak tertahan."
    },
    {
        time: "13:00",
        title: "tiba di lokasi kedua cafe favorit kita 48 island",
        icon: "🏝️",
        desc: "48 Island, tempat dimana semua ini bermula dan tempat penuh kenangan."
    },
    {
        time: "14:30",
        title: "Jalan jalan dan menikmati hari",
        icon: "🌞",
        desc: "jalan jalan berkeliling kota sambil mengenang momen berharga."
    }
];

const loveQuotes = [
    "“Cinta itu sederhana, saling menjaga dan saling percaya.”",
    "“Bersamamu, setiap detik terasa istimewa.”",
    "“Satu tahun, sejuta kenangan indah.”",
    "“Kamu adalah alasan aku tersenyum setiap hari.”",
    "“Semoga cinta kita selalu hangat seperti hari ini.”",
    "“Terima kasih sudah menjadi rumah terindah.”"
];

let currentRundown = 0;

function showRundown() {
    const rundownItem = document.getElementById('rundown-item');
    const progressBar = document.getElementById('progress-bar');
    const loveQuote = document.getElementById('love-quote');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');

    // Jika ingin tetap ada pesan selamat datang, gunakan currentRundown === 0
    // Jika tidak, hapus blok ini dan langsung tampilkan rundown pertama

    if (currentRundown === 0) {
        rundownItem.innerHTML = `
            <div style="font-size:1.1rem;color:#ff8c6b;">
                Selamat datang di acara anniversary kita!<br>
                Yuk, mulai perjalanan kenangan manis ini bersama-sama 💖
            </div>
        `;
        progressBar.style.width = "0%";
        loveQuote.textContent = "";
        prevBtn.disabled = true;
        nextBtn.disabled = false;
        nextBtn.textContent = "Lanjut";
        return;
    }

    if (currentRundown > rundownList.length) {
        rundownItem.innerHTML = `<span class="rundown-icon">💖</span><div><strong>Acara Selesai!</strong></div><div style="font-size:1rem;color:#a67c52;margin-top:0.3rem;">Terima kasih sudah menjadi bagian dari kisah cinta ini.</div>`;
        progressBar.style.width = "100%";
        loveQuote.textContent = "“Cinta kita tak akan pernah selesai.”";
        nextBtn.style.display = "none";
        prevBtn.disabled = false;
        return;
    } else {
        nextBtn.style.display = "";
    }

    const rundown = rundownList[currentRundown - 1];
    rundownItem.innerHTML = `
        <span class="rundown-icon">${rundown.icon}</span>
        <div><strong>${rundown.time}</strong> - ${rundown.title}</div>
        <div style="font-size:1rem;color:#a67c52;margin-top:0.3rem;">${rundown.desc}</div>
    `;
    const progress = (currentRundown / rundownList.length) * 100;
    progressBar.style.width = progress + "%";
    loveQuote.textContent = loveQuotes[(currentRundown - 1) % loveQuotes.length];
    prevBtn.disabled = currentRundown === 1;
    nextBtn.disabled = false;
    nextBtn.textContent = (currentRundown === rundownList.length) ? "Selesai" : "Lanjut";
}

document.getElementById('nextBtn').addEventListener('click', () => {
    if (currentRundown <= rundownList.length) {
        currentRundown++;
        showRundown();
    }
});

document.getElementById('prevBtn').addEventListener('click', () => {
    if (currentRundown > 1) {
        currentRundown--;
        showRundown();
    }
});

// Memories section
document.getElementById('shareButton').addEventListener('click', () => {
    const memory = prompt("Tulis momen favoritmu:");
    if (memory && memory.trim() !== "") {
        const memoryList = document.getElementById('memoryList');
        const div = document.createElement('div');
        div.className = 'memory-item';
        div.textContent = memory;
        memoryList.prepend(div);
    }
});

// Photo upload
document.getElementById('addPhotoBtn').addEventListener('click', () => {
    document.getElementById('photoInput').click();
});

document.getElementById('photoInput').addEventListener('change', function() {
    const files = this.files;
    if (files && files[0]) {
        const reader = new FileReader();
        reader.onload = function(e) {
            const gallery = document.getElementById('photoGallery');
            const img = document.createElement('img');
            img.src = e.target.result;
            img.alt = "Kenangan";
            img.style.width = "100px";
            img.style.height = "100px";
            img.style.objectFit = "cover";
            img.style.borderRadius = "12px";
            img.style.boxShadow = "0 2px 8px #ffbfae55";
            gallery.prepend(img);
        };
        reader.readAsDataURL(files[0]);
    }
});

// Initial load
showRundown();