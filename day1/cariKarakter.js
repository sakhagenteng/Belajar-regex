const text = "Aku! pergi ke# jalan thamrin"

const regexW = /\w+/g

const hasil = text.match(regexW)

console.log(hasil) // Menghilangkan selain word seperti ! dan #