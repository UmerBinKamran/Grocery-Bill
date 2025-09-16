// Function to calculate total for an item
function calculateItemTotal(quantity, price) {
  return quantity * price;
}

// Function to print the bill
function printBill(riceQty, chickenQty, beansQty) {
  // Prices per Kg
  var priceRice = 280;
  var priceChicken = 520;
  var priceBeans = 300;

  // Calculate totals
  var totalRice = calculateItemTotal(riceQty, priceRice);
  var totalChicken = calculateItemTotal(chickenQty, priceChicken);
  var totalBeans = calculateItemTotal(beansQty, priceBeans);

  // Calculate grand total
  var grandTotal = totalRice + totalChicken + totalBeans;

  // Display bill
  console.log("---------- Infernal Mart ----------");
  console.log("---------- Grocery Bill ----------");
  console.log(
    "Rice: " + riceQty + " Kg x Rs " + priceRice + " = Rs " + totalRice
  );
  console.log(
    "Chicken: " +
      chickenQty +
      " Kg x Rs " +
      priceChicken +
      " = Rs " +
      totalChicken
  );
  console.log(
    "Beans: " + beansQty + " Kg x Rs " + priceBeans + " = Rs " + totalBeans
  );
  console.log("---------------------------------");
  console.log("Total Bill = Rs " + grandTotal);
  console.log("---------------------------------");
}

// Ask user for input
var rice = +prompt("Enter the quantity of Rice (Kgs)");
var chicken = +prompt("Enter the quantity of Chicken (Kgs)");
var beans = +prompt("Enter the quantity of Beans (Kgs)");

// Call the function with user input
printBill(rice, chicken, beans);
