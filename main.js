// ============================================
// PHASE 1: SHOP INFORMATION
// ============================================
const shop = {
  name: "BunaBox",
  location: {
    city: "Addis Ababa",
    country: "Ethiopia",
    address: "Bole Road, Building 12",
  },
  owner: {
    firstName: "Hana",
    lastName: "Tesfaye",
    phone: "+251911234567",
  },
  currency: "ETB",
  openingYear: 2022,
};

console.log(
  `Welcome to ${shop.name} — located in ${shop.location.city}, owned by ${shop.owner.firstName}.`,
);

// ============================================
// PHASE 2: CUSTOMER ORDERS
// ============================================
const orders = [
  {
    id: "001",
    customer: "Abel",
    item: "Coffee",
    qty: 2,
    price: 80,
    status: "Paid",
    note: "Extra hot",
  },
  {
    id: "002",
    customer: "Sara",
    item: "Tea",
    qty: 1,
    price: 40,
    status: "Paid",
  },
  {
    id: "003",
    customer: "Dawit",
    item: "Sandwich",
    qty: 2,
    price: 120,
    status: "Pending",
    note: "No onions",
  },
  {
    id: "004",
    customer: "Liya",
    item: "Macchiato",
    qty: 1,
    price: 100,
    status: "Paid",
  },
  {
    id: "005",
    customer: "Mahi",
    item: "Juice",
    qty: 1,
    price: 90,
    status: "Paid",
  },
  {
    id: "006",
    customer: "Nahom",
    item: "Cake",
    qty: 2,
    price: 70,
    status: "Pending",
  },
];

// Calculate totals using map and spread
const ordersWithTotal = orders.map((order) => ({
  ...order,
  total: order.qty * order.price,
}));

// Display function
function printOrders(list) {
  console.log("\nCUSTOMER ORDERS");
  console.log("-".repeat(60));
  console.log("Order   Customer   Item        Qty   Total   Status");
  console.log("-".repeat(60));

  list.forEach(({ id, customer, item, qty, total, status }) => {
    const idPad = `#${id}`.padEnd(8);
    const custPad = customer.padEnd(11);
    const itemPad = item.padEnd(12);
    const qtyPad = String(qty).padEnd(6);
    const totalPad = String(total).padEnd(8);

    console.log(`${idPad}${custPad}${itemPad}${qtyPad}${totalPad}${status}`);
  });
}

// Run the display function
printOrders(ordersWithTotal);
// ============================================
// PHASE 3: ORDER ANALYSIS & CALCULATIONS
// ============================================

// 1. Count the orders
const totalOrders = ordersWithTotal.length;
const paidOrders = ordersWithTotal.filter(o => o.status === "Paid");
const pendingOrders = ordersWithTotal.filter(o => o.status === "Pending");

// 2. Calculate Money (using reduce)
const revenue = paidOrders.reduce((sum, o) => sum + o.total, 0);
const outstanding = pendingOrders.reduce((sum, o) => sum + o.total, 0);
const totalValue = ordersWithTotal.reduce((sum, o) => sum + o.total, 0);
const avgOrder = totalValue / totalOrders;

// 3. Find the Most Expensive Order
const mostExpensive = ordersWithTotal.reduce((max, o) => 
  o.total > max.total ? o : max
);

// 4. Get Unique Items
const uniqueItems = [...new Set(ordersWithTotal.map(o => o.item))];

// 5. Search for a customer (We are searching for Liya)
const searchCustomer = "Liya";
const foundOrder = ordersWithTotal.find(
  o => o.customer.toLowerCase() === searchCustomer.toLowerCase()
);

// --- PRINT THE ANALYSIS TO THE TERMINAL ---
console.log("\nORDER SUMMARY");
console.log("-".repeat(60));
console.log(`Total Orders: ${totalOrders}`);
console.log(`Paid Orders: ${paidOrders.length}`);
console.log(`Pending Orders: ${pendingOrders.length}`);

console.log("\nFINANCIAL SUMMARY");
console.log("-".repeat(60));
console.log(`Revenue Collected: ${revenue} ETB`);
console.log(`Outstanding Amount: ${outstanding} ETB`);
console.log(`Total Order Value: ${totalValue} ETB`);
console.log(`Average Order Value: ${avgOrder.toFixed(2)} ETB`);

console.log("\nMOST EXPENSIVE ORDER");
console.log("-".repeat(60));
console.log(`Customer: ${mostExpensive.customer}`);
console.log(`Item: ${mostExpensive.item}`);
console.log(`Order Total: ${mostExpensive.total} ETB`);
console.log(`Payment Status: ${mostExpensive.status}`);

console.log("\nUNIQUE ITEMS ORDERED");
console.log("-".repeat(60));
console.log(uniqueItems.join(", "));

console.log("\nCUSTOMER SEARCH");
console.log("-".repeat(60));
console.log(`Searching for: ${searchCustomer}`);
if (foundOrder) {
  console.log(`Customer: ${foundOrder.customer}`);
  console.log(`Item: ${foundOrder.item}`);
  console.log(`Quantity: ${foundOrder.qty}`);
  console.log(`Payment Status: ${foundOrder.status}`);
} else {
  console.log("Customer not found.");
}

// ============================================
// PHASE 4: STRINGS & JSON CONVERSION
// ============================================
// Convert the orders array into a JSON string
const ordersJSON = JSON.stringify(ordersWithTotal, null, 2);

// Parse it back into a JavaScript array
const parsedOrders = JSON.parse(ordersJSON);

console.log("\n--- JSON DEMONSTRATION ---");
console.log(`Successfully parsed ${parsedOrders.length} orders from JSON.`);
console.log(`First parsed customer: ${parsedOrders[0].customer}`);

// ============================================
// PHASE 5: THE FINAL SHOP REPORT
// ============================================
function printFinalReport() {
  const line = "=".repeat(50);
  const dash = "-".repeat(50);

  console.log("\n" + line);
  console.log("   BUNABOX COFFEE SHOP DAILY REPORT");
  console.log(line);
  console.log(`Shop: ${shop.name}`);
  console.log(`Location: ${shop.location.city}`);
  console.log(`Owner: ${shop.owner.firstName}`);

  // Print the orders table (using the function we made earlier)
  printOrders(ordersWithTotal);

  console.log("\nORDER SUMMARY");
  console.log(dash);
  console.log(`Total Orders: ${totalOrders}`);
  console.log(`Paid Orders: ${paidOrders.length}`);
  console.log(`Pending Orders: ${pendingOrders.length}`);

  console.log("\nFINANCIAL SUMMARY");
  console.log(dash);
  console.log(`Revenue Collected: ${revenue} ETB`);
  console.log(`Outstanding Amount: ${outstanding} ETB`);
  console.log(`Total Order Value: ${totalValue} ETB`);
  console.log(`Average Order Value: ${avgOrder.toFixed(2)} ETB`);

  console.log("\nMOST EXPENSIVE ORDER");
  console.log(dash);
  console.log(`Customer: ${mostExpensive.customer}`);
  console.log(`Item: ${mostExpensive.item}`);
  console.log(`Order Total: ${mostExpensive.total} ETB`);
  console.log(`Payment Status: ${mostExpensive.status}`);

  console.log("\nUNIQUE ITEMS ORDERED");
  console.log(dash);
  console.log(uniqueItems.join(", "));

  console.log("\nCUSTOMER SEARCH");
  console.log(dash);
  console.log(`Searching for: ${searchCustomer}`);
  if (foundOrder) {
    console.log(`Customer: ${foundOrder.customer}`);
    console.log(`Item: ${foundOrder.item}`);
    console.log(`Quantity: ${foundOrder.qty}`);
    console.log(`Payment Status: ${foundOrder.status}`);
  }

  console.log(line);
  console.log("           END OF REPORT");
  console.log(line);
}

// Call the final report function to run it!
printFinalReport();