const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Nama Depan :", (namaDepan) => {

rl.question("Nama Belakang :", (namaBelakang) =>{
    const namaLengkap = namaDepan + " " + namaBelakang;
    console.log("Nama Lengkap Kamu =", namaLengkap);
    rl.close();
    process.exit();
    })
})

