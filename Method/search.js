const text = "belajar itu mudah kan"

const regexSearch = /mudah/; // cari 'mudah'

const search = text.search(regexSearch) // Method search cari 'mudah'

console.log(search); //output = 12 
// Hitung mulai dari 0, Space di hitung 1 char