class Bok {
    titel: string = "";
    forfattare: string = "";
    isbn: string = "";
    antalSidor: number = 0;
}


const bok1 = new Bok();
bok1.titel = "blinka lilla stjärna";
bok1.forfattare = "jag";
bok1.isbn = "3252534531";
bok1.antalSidor = 1;

const bok2 = new Bok();
bok2.titel = "Mitt liv some en person";
bok2.forfattare = "john doe";
bok2.isbn = "123456789";
bok2.antalSidor = 1351;


console.log("Bok1", bok1);
console.log("Bok2", bok2);