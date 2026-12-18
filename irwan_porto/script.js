// File JavaScript utama untuk Personal Portfolio

// Ganti nomor tujuan di bawah ini dengan nomor WhatsApp Anda (format kode negara tanpa tanda +)
const WHATSAPP_NUMBER = "628XXXXXXXXXX";

const messageForm = document.getElementById("message-form");

if (messageForm) {
    messageForm.addEventListener("submit", function (event) {
        // Mencegah halaman melakukan reload saat form dikirim
        event.preventDefault();

        const senderName = document.getElementById("sender-name").value.trim();
        const messageSubject = document.getElementById("message-subject").value.trim();
        const messageBody = document.getElementById("message-body").value.trim();

        // Validasi agar semua kolom wajib diisi
        if (!senderName || !messageSubject || !messageBody) {
            alert("Harap isi semua kolom (Nama pengirim, Judul pesan, dan Isi pesan) terlebih dahulu.");
            return;
        }

        // Menyusun format teks pesan
        const formattedText =
            "Halo, saya " + senderName + ".\n" +
            "Judul: " + messageSubject + "\n\n" +
            "Pesan:\n" + messageBody;

        // Mengamankan teks untuk dimasukkan ke dalam URL menggunakan encodeURIComponent
        const encodedText = encodeURIComponent(formattedText);
        const whatsappUrl = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodedText;

        // Membuka tautan WhatsApp di tab baru
        window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    });
}
