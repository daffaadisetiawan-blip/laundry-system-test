// WhatsApp Integration JavaScript

// Handler untuk form kontak
function initContactForm() {
    const contactForm = document.getElementById('contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const phone = document.getElementById('phone').value;
            const service = document.getElementById('service').value;
            const message = document.getElementById('message').value;
            
            // Validasi form
            if (!name || !phone || !service || !message) {
                alert('Harap lengkapi semua field yang wajib diisi!');
                return;
            }
            
            // Kirim ke WhatsApp
            sendWhatsAppMessage(name, email, phone, service, message);
            
            // Reset form setelah pengiriman
            this.reset();
        });
    }
}

// Fungsi untuk mengirim pesan ke WhatsApp
function sendWhatsAppMessage(name, email, phone, service, message) {
    const whatsappMessage = `Halo LaundryExpress,

Saya tertarik dengan layanan laundry Anda. Berikut detail pesanan saya:

📋 *Data Pemesan:*
• Nama: ${name}
• Email: ${email || 'Tidak diisi'}
• Telepon: ${phone}

🎯 *Layanan yang Diminati:* ${service}

💬 *Pesan:*
${message}

Saya menunggu konfirmasi dan informasi lebih lanjut. Terima kasih!`;

    const encodedMessage = encodeURIComponent(whatsappMessage);
    const whatsappURL = `https://wa.me/6281293374731?text=${encodedMessage}`;
    
    window.open(whatsappURL, '_blank');
}

// Quick order buttons
function initQuickOrderButtons() {
    // Tombol pesan cepat di bagian kontak
    const quickOrderBtn = document.querySelector('.contact-info .whatsapp-btn');
    if (quickOrderBtn) {
        quickOrderBtn.addEventListener('click', function(e) {
            e.preventDefault();
            const quickMessage = `Halo LaundryExpress,

Saya ingin berkonsultasi tentang layanan laundry yang tersedia.

Mohon informasikan layanan dan harga terbaru.

Terima kasih!`;
            
            const encodedMessage = encodeURIComponent(quickMessage);
            const whatsappURL = `https://wa.me/6281293374731?text=${encodedMessage}`;
            window.open(whatsappURL, '_blank');
        });
    }
}

// Initialize WhatsApp functions
document.addEventListener('DOMContentLoaded', function() {
    initContactForm();
    initQuickOrderButtons();
    
    console.log('WhatsApp Integration Loaded!');
});