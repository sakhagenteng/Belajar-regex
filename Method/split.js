const text = "apel;ayam;kucing;babi"

const regexSplit = /[\s;]+/ //Tambahkan variasi pemabatas sesuka hati misal ; , atau . 

/* /[\s,]+/ untuk batas , 
/[\s.]+/ untuk batas .
*/

const hasilSplit = text.split(regexSplit)

console.log(hasilSplit); // Output 4 object [apel, ayam, kucing, babi]
