// Memastikan kod hanya berjalan selepas keseluruhan struktur HTML selesai dimuatkan
document.addEventListener("DOMContentLoaded", function() {
    
    // Mengambil elemen borang pendaftaran daripada contact.html menggunakan ID
    const borangKeahlian = document.getElementById("fanClubForm");

    // Menyemak sama ada borang wujud pada halaman aktif (mengelakkan ralat pada fail index/squad)
    if (borangKeahlian) {
        
        // Mendengar aksi "submit" (apabila butang hantar ditekan)
        borangKeahlian.addEventListener("submit", function(event) {
            
            // Menghalang borang daripada refresh halaman secara automatik sebelum divalidasi
            event.preventDefault();

            // Mengambil nilai input daripada kotak teks (Nama dan Emel)
            const namaInput = document.getElementById("nama").value.trim();
            const emelInput = document.getElementById("emel").value.trim();

            // VALIDASI INTERAKTIF: Menyemak jika ada medan ruangan yang kosong
            if (namaInput === "" || emelInput === "") {
                // Memaparkan amaran jika maklumat tidak lengkap
                alert("Sila isi Nama Penuh dan Alamat Emel anda sebelum menghantar!");
            } else {
                // Memaparkan mesej sambutan kejayaan jika semua data diisi dengan betul
                alert(`Tahniah ${namaInput}! Selamat Datang ke PSG Fan Club! Pendaftaran anda berjaya.`);
                
                // Mengosongkan semula borang selepas berjaya dihantar
                borangKeahlian.reset();
            }
        });
    }
});