const text = '2025;20;5'
const regexMatchAll = /\d{2}/g

const hasil = text.matchAll(regexMatchAll);

for(const match of hasil) {
    console.log(match)
}