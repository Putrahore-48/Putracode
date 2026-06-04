// Data sementara (in-memory)
// Pengganti database untuk latihan

let mahasiswa = [
  {
    id: 1,
    nama: 'Arnevo Putra',
    nim: '2024045',
    jurusan: 'Teknik Informatika'
  },
  {
    id: 2,
    nama: 'Ani Rahayu',
    nim: '2024002',
    jurusan: 'Sistem Informasi'
  }
];

// nextId untuk auto-increment ID baru
let nextId = 3;

module.exports = {
  mahasiswa,
  getNextId: () => nextId++
};