const text = "Halo barang ini harganya 100 ribu, mahall 200 ribu banget"
const regexCariAngka = /\d+/g

const hasilRegex = text.match(regexCariAngka)

console.log(hasilRegex)