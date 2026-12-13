const inventory = [
  { name: "flour", quantity: 5 },
  { name: "rice", quantity: 5 },
];

function findProductIndex(productName) {
  for (let i = 0; i < inventory.length; i++) {
    if (inventory[i].name === productName.toLowerCase()) {
      return i;
    }
  }
  return -1;
}

function addProduct(product) {
  const productName = product.name.toLowerCase();
  const productIndex = findProductIndex(productName);
  const productQuantity = product.quantity;

  if (productIndex === -1) {
    inventory.push({ name: productName, quantity: product.quantity });
    console.log(`${productName} added to inventory`);
  } else {
    inventory[productIndex].quantity += productQuantity;
    console.log(`${productName} quantity updated`);
  }
}

function removeProduct(productToRemove, quantityToRemove) {
  const productName = productToRemove.toLowerCase();
  const productIndex = findProductIndex(productName);

  if (productIndex === -1) {
    console.log(`${productName} not found`);
    return;
  }

  const productCurrentStock = inventory[productIndex].quantity;
  const productStockDifference = productCurrentStock - quantityToRemove;

  if (productStockDifference === 0) {
    inventory.splice(productIndex, 1);
  } else if (productStockDifference < 0) {
    console.log(
      `Not enough ${productName} available, remaining pieces: ${productCurrentStock}`,
    );
  } else {
    inventory[productIndex].quantity = productStockDifference;
    console.log(
      `Remaining ${productName} pieces: ${inventory[productIndex].quantity}`,
    );
  }
}

// Test Case
removeProduct("FLOUR", 10);
