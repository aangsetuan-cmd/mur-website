// Global Variables
let selectedCharacter = null;
let characterSelected = false;
let photoGalleryData = [];
let albumGalleryData = [];

// Initialize floating hearts
function createFloatingHearts() {
    const container = document.getElementById('hearts-container');
    const hearts = ['❤️', '💕', '💖', '💗', '💝', '💘'];
    
    setInterval(() => {
        const heart = document.createElement('div');
        heart.className = 'heart';
        heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
        heart.style.left = Math.random() * 100 + '%';
        heart.style.animationDuration = (Math.random() * 5 + 5) + 's';
        heart.style.fontSize = (Math.random() * 20 + 15) + 'px';
        container.appendChild(heart);
        
        setTimeout(() => {
            heart.remove();
        }, 10000);
    }, 1000);
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    createFloatingHearts();
    loadSavedData();
});

// Intro Section - Yes Button
document.getElementById('yes-btn').addEventListener('click', function() {
    const name = document.getElementById('name').value.trim();
    const pure = document.getElementById('pure').value.trim().toLowerCase();
    
    if (!name) {
        showAlert('Isi nama kamu dulu dong sayang! 😊');
        return;
    }
    
    if (pure !== 'ya') {
        showAlert('Harus jawab "ya" untuk murni kasih! 💕');
        return;
    }
    
    // Save name to localStorage
    localStorage.setItem('userName', name);
    
    // Transition to main section
    document.getElementById('intro-section').style.display = 'none';
    document.getElementById('main-section').style.display = 'block';
    document.getElementById('user-name').textContent = name;
    
    // Scroll to top
    window.scrollTo(0, 0);
});

// Intro Section - No Button (Dodging animation)
document.getElementById('no-btn').addEventListener('click', function() {
    const noText = document.getElementById('no-animation');
    noText.style.display = 'block';
    
    setTimeout(() => {
        noText.style.display = 'none';
    }, 3000);
});

// Theme Selector
document.querySelectorAll('.theme-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        const theme = this.getAttribute('data-theme');
        document.body.className = 'theme-' + theme;
        localStorage.setItem('theme', theme);
        showAlert('Tema berhasil diganti! 🎨');
    });
});

// Profile Picture Upload
document.getElementById('profile-input').addEventListener('change', function(event) {
    const file = event.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            document.getElementById('profile-pic').src = e.target.result;
            localStorage.setItem('profilePic', e.target.result);
            showAlert('Foto profil berhasil diupdate! 📷');
        };
        reader.readAsDataURL(file);
    }
});

// Character Selection
document.querySelectorAll('.character-card').forEach(card => {
    card.addEventListener('click', function() {
        if (!characterSelected) {
            // Remove previous selection
            document.querySelectorAll('.character-card').forEach(c => {
                c.classList.remove('selected');
            });
            
            // Add selection to clicked card
            this.classList.add('selected');
            selectedCharacter = this.getAttribute('data-id');
            characterSelected = true;
            
            const characterName = this.querySelector('.character-name').textContent;
            const msg = document.getElementById('character-selected-msg');
            msg.textContent = `✨ Kamu memilih ${characterName}! Pilihan yang bagus! Tidak bisa ganti lagi ya~ 💕`;
            msg.style.display = 'block';
            
            localStorage.setItem('selectedCharacter', selectedCharacter);
            localStorage.setItem('characterSelected', 'true');
            
            showAlert('Karakter berhasil dipilih! 🎭');
        } else {
            showAlert('Kamu sudah pilih karakter! Tidak bisa ganti lagi ya~ 😉');
        }
    });
});

// Photo Gallery Upload
document.getElementById('photo-input').addEventListener('change', function(event) {
    const files = event.target.files;
    const gallery = document.getElementById('photo-gallery');
    
    Array.from(files).forEach(file => {
        const reader = new FileReader();
        reader.onload = function(e) {
            const photoData = e.target.result;
            photoGalleryData.push(photoData);
            addPhotoToGallery(photoData, gallery, 'photo');
            saveGalleryData();
        };
        reader.readAsDataURL(file);
    });
    
    showAlert(`${files.length} foto berhasil diupload! 📸`);
});

// Album Upload
document.getElementById('album-input').addEventListener('change', function(event) {
    const files = event.target.files;
    const gallery = document.getElementById('album-gallery');
    
    Array.from(files).forEach(file => {
        const reader = new FileReader();
        reader.onload = function(e) {
            const photoData = e.target.result;
            albumGalleryData.push(photoData);
            addPhotoToGallery(photoData, gallery, 'album');
            saveGalleryData();
        };
        reader.readAsDataURL(file);
    });
    
    showAlert(`${files.length} foto berhasil ditambahkan ke album! 🖼️`);
});

// Add photo to gallery with delete button
function addPhotoToGallery(photoData, gallery, type) {
    const photoItem = document.createElement('div');
    photoItem.className = 'photo-item';
    
    const img = document.createElement('img');
    img.src = photoData;
    
    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'delete-btn';
    deleteBtn.innerHTML = '×';
    deleteBtn.onclick = function() {
        if (confirm('Hapus foto ini? 🗑️')) {
            photoItem.remove();
            if (type === 'photo') {
                photoGalleryData = photoGalleryData.filter(p => p !== photoData);
            } else {
                albumGalleryData = albumGalleryData.filter(p => p !== photoData);
            }
            saveGalleryData();
            showAlert('Foto berhasil dihapus!');
        }
    };
    
    photoItem.appendChild(img);
    photoItem.appendChild(deleteBtn);
    gallery.appendChild(photoItem);
}

// Save Memory Function
function saveMemory(drawerNum) {
    const memory = document.getElementById('memory' + drawerNum).value.trim();
    
    if (!memory) {
        showAlert('Tulis kenangan dulu ya! ✍️');
        return;
    }
    
    localStorage.setItem('memory' + drawerNum, memory);
    showAlert(`Kenangan di Laci ${drawerNum} berhasil disimpan! 💝`);
}

// Love Counter
document.getElementById('calculate-btn').addEventListener('click', function() {
    const startDate = document.getElementById('start-date').value;
    
    if (!startDate) {
        showAlert('Pilih tanggal mulai hubungan dulu! 📅');
        return;
    }
    
    const start = new Date(startDate);
    const today = new Date();
    const diffTime = Math.abs(today - start);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    const result = document.getElementById('days-together');
    result.innerHTML = `
        <div>🎉 Kita sudah bersama selama:</div>
        <div style="font-size: 2em; margin: 10px 0;">${diffDays} Hari</div>
        <div>💕 Semoga makin lama makin sayang! 💕</div>
    `;
    result.style.display = 'block';
    
    localStorage.setItem('startDate', startDate);
});

// Random Love Messages
const loveMessages = [
    "Kamu adalah alasan aku tersenyum setiap hari 😊💕",
    "Bersamamu, setiap hari terasa istimewa 🌟",
    "Kamu membuat hidupku lebih berwarna 🌈💖",
    "Terima kasih sudah menjadi bagian dari hidupku 💝",
    "Kamu adalah hadiah terindah dalam hidupku 🎁",
    "Setiap momen bersamamu adalah kenangan berharga 📸💕",
    "Kamu membuat dunia ini lebih indah 🌸",
    "Aku bersyukur memilikimu dalam hidupku 🙏💖",
    "Kamu adalah sumber kebahagiaanku 😊✨",
    "Bersamamu, aku merasa sempurna 💕",
    "Kamu adalah cinta sejatiku 💘",
    "Setiap hari bersamamu adalah petualangan baru 🚀💖",
    "Kamu membuat hatiku berdebar kencang 💓",
    "Aku mencintaimu lebih dari apapun 💕💕💕",
    "Kamu adalah impian yang menjadi kenyataan ✨💖"
];

document.getElementById('random-message-btn').addEventListener('click', function() {
    const randomIndex = Math.floor(Math.random() * loveMessages.length);
    const message = loveMessages[randomIndex];
    document.getElementById('love-message').textContent = message;
    
    // Add heartbeat animation
    const messageEl = document.getElementById('love-message');
    messageEl.classList.add('heartbeat');
    setTimeout(() => {
        messageEl.classList.remove('heartbeat');
    }, 1500);
});

// Save all gallery data to localStorage
function saveGalleryData() {
    localStorage.setItem('photoGallery', JSON.stringify(photoGalleryData));
    localStorage.setItem('albumGallery', JSON.stringify(albumGalleryData));
}

// Load saved data from localStorage
function loadSavedData() {
    // Load theme
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
        document.body.className = 'theme-' + savedTheme;
    }
    
    // Load profile picture
    const savedProfilePic = localStorage.getItem('profilePic');
    if (savedProfilePic) {
        document.getElementById('profile-pic').src = savedProfilePic;
    }
    
    // Load character selection
    const savedCharacter = localStorage.getItem('selectedCharacter');
    const isCharacterSelected = localStorage.getItem('characterSelected');
    if (savedCharacter && isCharacterSelected === 'true') {
        characterSelected = true;
        selectedCharacter = savedCharacter;
        const card = document.querySelector(`.character-card[data-id="${savedCharacter}"]`);
        if (card) {
            card.classList.add('selected');
            const characterName = card.querySelector('.character-name').textContent;
            const msg = document.getElementById('character-selected-msg');
            msg.textContent = `✨ Kamu sudah memilih ${characterName}! 💕`;
            msg.style.display = 'block';
        }
    }
    
    // Load photo galleries
    const savedPhotoGallery = localStorage.getItem('photoGallery');
    if (savedPhotoGallery) {
        photoGalleryData = JSON.parse(savedPhotoGallery);
        const gallery = document.getElementById('photo-gallery');
        photoGalleryData.forEach(photo => {
            addPhotoToGallery(photo, gallery, 'photo');
        });
    }
    
    const savedAlbumGallery = localStorage.getItem('albumGallery');
    if (savedAlbumGallery) {
        albumGalleryData = JSON.parse(savedAlbumGallery);
        const gallery = document.getElementById('album-gallery');
        albumGalleryData.forEach(photo => {
            addPhotoToGallery(photo, gallery, 'album');
        });
    }
    
    // Load memories
    for (let i = 1; i <= 4; i++) {
        const savedMemory = localStorage.getItem('memory' + i);
        if (savedMemory) {
            document.getElementById('memory' + i).value = savedMemory;
        }
    }
    
    // Load start date
    const savedStartDate = localStorage.getItem('startDate');
    if (savedStartDate) {
        document.getElementById('start-date').value = savedStartDate;
    }
}

// Custom alert function
function showAlert(message) {
    // Create alert element
    const alertDiv = document.createElement('div');
    alertDiv.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(135deg, #ff69b4 0%, #ff1493 100%);
        color: white;
        padding: 15px 25px;
        border-radius: 15px;
        box-shadow: 0 8px 20px rgba(255, 20, 147, 0.4);
        z-index: 10000;
        font-weight: bold;
        animation: slideInRight 0.5s ease-out;
    `;
    alertDiv.textContent = message;
    
    document.body.appendChild(alertDiv);
    
    setTimeout(() => {
        alertDiv.style.animation = 'slideOutRight 0.5s ease-out';
        setTimeout(() => {
            alertDiv.remove();
        }, 500);
    }, 3000);
}

// Add CSS animations for alerts
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);
