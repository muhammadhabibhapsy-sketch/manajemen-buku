
const readline = require("readline"); // Mengambil fungsi input dari Node.js

const rl = readline.createInterface({ // Membuat penghubung terminal
    input: process.stdin,
    output: process.stdout
});

let daftarBuku = []; // Tempat penampungan data buku

// Fungsi untuk menambah buku
function tambahBuku(judul, penulis) {
    const buku = {
        id: daftarBuku.length + 1,
        judul: judul,
        penulis: penulis
    };
    daftarBuku.push(buku);
    console.log(`\nBuku "${judul}" berhasil ditambahkan.`);
}

// Fungsi untuk menampilkan semua buku
function tampilkanBuku() {
    console.log("\n===== DAFTAR BUKU =====");
    if (daftarBuku.length === 0) {
        console.log("Belum ada buku dalam daftar.");
    } else {
        daftarBuku.forEach((buku) => {
            console.log(`${buku.id}. ${buku.judul} - ${buku.penulis}`);
        });
    }
    console.log("=======================");
}

// Fungsi simulasi loading mengambil data
function ambilDataBuku() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Data berhasil dimuat dari server.");
        }, 1500);
    });
}

// Fungsi utama aplikasi
async function main() {
    console.log("===== APLIKASI MANAJEMEN BUKU =====");
    
    const pesan = await ambilDataBuku();
    console.log(pesan);
    
    // Meminta input dari pengguna
    rl.question("\nMasukkan judul buku: ", (judul) => {
        rl.question("Masukkan nama penulis: ", (penulis) => {
            tambahBuku(judul, penulis);
            tampilkanBuku();
            rl.close(); // Menutup sesi input
        });
    });
}

// Menjalankan program
main(); 