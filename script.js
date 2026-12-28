let shoppingList = ["Milk", "Bread", "Eggs", "Rice"];

console.log("My Shopping List:");

for (let i = 0; i < shoppingList.length; i++) {

    console.log(shoppingList[i]);

}

// Add a new item
shoppingList.push("Butter");

console.log("Updated Shopping List:");

console.log(shoppingList);

// Remove the last item
shoppingList.pop();

console.log("Final Shopping List:");

console.log(shoppingList);