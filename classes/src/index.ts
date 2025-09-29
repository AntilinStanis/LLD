import { OrderStatus } from "./ennums/ennum";

class Car {
    private brand: string;
    private model: string;
    private speed: number;

    constructor(brand: string, model: string) {
        this.brand = brand;
        this.model = model;
        this.speed = 0;
    }

    accelerate(increment: number): void {
        this.speed += increment;
    }

    displayStatus(): void {
        console.log(`${this.brand} is running at ${this.speed} km/h.`);
    }
}

let car1 = new Car("Honda","city");

car1.accelerate(50);

car1.displayStatus();



//   Using Enums in code 
const status: OrderStatus = OrderStatus.SHIPPED;

if (status === OrderStatus.SHIPPED) {
    console.log("Your package is on the way!");
}