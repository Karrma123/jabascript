/*
const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const umur = Number(jawaban);

rl.question("Umur Anda Berapa ", (jawaban)=> {
    if(jawaban <= 5 ){
        console.log("Bayi");
    } else if (jawaban <= 10 ){
        console.log("Kamu sudah gede ya :v");
    } else {
        console.log("goblog sih :v")
    }
    rl.close();
    process.exit();
});
*/

const readline = require("readline")

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function tanyaBerat(){
rl.question("Berapa berat kamu: ", (beratInput) =>{
    if (isNaN(beratInput)){
        console.log("bukan angka lu tolol ya");
        tanyaBerat();
    } else {
 rl.question("Berapa tinggi kamu: ", (tinggiInput) =>{
    if (isNaN(tinggiInput)){
        console.log("bukan angka.");
        tanyaBerat();
    } else {
    const tinggi = Number(tinggiInput);
    const berat = Number(beratInput);
    const bmi = berat / (tinggi * tinggi);
    
    if(bmi < 18.5 ){
        console.log("Kurus");
    } else if (bmi < 24.9){
        console.log("Normal");
    } else if (bmi < 29.9){
        console.log("Gendut");
    } else{
        console.log("obesitas GOBLOG");
    }
    rl.close();
    process.exit();
    }
 });
 }
});
}
tanyaBerat();