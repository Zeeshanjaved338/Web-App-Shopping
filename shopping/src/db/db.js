import pizzaImg from "../Images/pizza.png";
import burgerImg from "../Images/burger.png";
import cocaImg from "../Images/coca.png";
import saladImg from "../Images/salad.png";
import waterImg from "../Images/water.png";
import iceCreamImg from "../Images/icecream.png";
import kebabImg from "../Images/kebab.png";

export function getData() {
  return [
    { title: "Pizza", price: 17.99, Image: pizzaImg,id:1 },
    { title: "Burger", price: 15, Image: burgerImg,id:2 },
    { title: "Coca", price: 3.5, Image: cocaImg ,id:3},
    { title: "Kebab", price: 13.99, Image: kebabImg,id:7 },
    { title: "Salad", price: 2.5, Image: saladImg,id:4 },
    { title: "Bottle of water", price: 0.99, Image: waterImg,id:5 },
    { title: "Ice cream", price: 2.99, Image: iceCreamImg,id:6},
  ];
}
