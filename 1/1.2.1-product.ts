class Product {
    name: string = "";
    price: number = 0;
    stockQuantity: number = 0;
    inStock: boolean = false;

    constructor(name: string, price: number, stockQuantity: number, inStock: boolean) {
        this.name = name;
        this.price = price;
        this.stockQuantity = stockQuantity;
        this.inStock = inStock;
    }
}


const prod1 = new Product(
    "Grandiosa salami mozzarella 4x megapack", 
    11.99, 
    20, 
    true
);

const prod2 = new Product(
    "2m HDMI kabel", 
    8.50, 
    0, 
    false
);

const prod3 = new Product(
    "TP link ethernet adapter", 
    29.99, 
    8, 
    true
);

console.log(prod1);
console.log(prod2);
console.log(prod3);