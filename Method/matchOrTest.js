const text = "Hello, 200 hii";

const regex = /\d+/g; // /\d+ cari angka /g global

const hasilMatch = text.match(regex); // return object dan bool
const hasilTest = regex.test(text); // return bool

function MethodTest() {
    console.log("Hasil Test", hasilTest);
    
    if(hasilTest) {
        console.log("Hasil Test true")
    } else {
        console.log("Hasil Test false")
    }
}

function methodMatch() {
    console.log("Hasil Match", hasilMatch);

    if(hasilMatch) {
        console.log("Hasil Match true")
    } else {
        console.log("Hasil Match false")
    }
}

MethodTest();
methodMatch();

//Match mencari yang cocok dari sebuah object dan akan return 2 hal, object dan bool

//Test mencari apakah ada yang cocok atau tidak hanya return bool
