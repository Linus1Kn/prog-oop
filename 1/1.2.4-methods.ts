class Rectangle {
    width: number;
    height: number;

    constructor(width: number, height: number) {
        this.width = width;
        this.height = height;
    }

    calculateArea(): number {
        return this.width * this.height;
    }
    calculatePerimeter(): number {
        return 2 * this.width + 2 * this.height;
    }
}

function printThing(i: number, rect: Rectangle){
    console.log("Rectangle", i.toString());
    console.log("- Width:", rect.width);
    console.log("- Height:", rect.height);
    console.log("- Area:", rect.calculateArea());
    console.log("- Perimeter:", rect.calculatePerimeter());
}

const rectangle1 = new Rectangle(10, 5);
const rectangle2 = new Rectangle(4, 3);
const rectangle3 = new Rectangle(20, 5);

printThing(1, rectangle1);
printThing(2, rectangle2);
printThing(3, rectangle3);