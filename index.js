import * as cartService from "./services/cart.js";
import createItem from "./services/item.js";

const myCart = [];
const myWhishList = [];

console.log("Welcome to the your Shopee Cart!");


const item1 = await createItem("Pokemon TCG Elite Trainer Box", 299.99, 1);
const item2 = await createItem("Pokemon 2 packs Elite trainer", 20.99, 1);


await cartService.addItem(myCart, item1);
await cartService.addItem(myCart, item2);


await cartService.removeItem(myCart, item2);
await cartService.removeItem(myCart, item2);
await cartService.removeItem(myCart, item2);

await cartService.displaycart(myCart);
await cartService.calculateTotal(myCart);