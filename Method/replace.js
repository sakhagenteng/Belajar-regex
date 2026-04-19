const text = "Kucing ini galak karena rabies";

const regexReplace = /galak/

const HasilReplace = text.replace(regexReplace, "baik")

console.log(HasilReplace) // output = 'Kucing ini baik karena rabies