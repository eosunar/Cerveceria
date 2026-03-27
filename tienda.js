const cartChip = document.getElementById('cartChip');
const cartItems = document.getElementById('cartItems');
const cartTotal = document.getElementById('cartTotal');
const products = document.querySelectorAll('.shop-card');

let count = 0;
let total = 0;

products.forEach((card) => {
  const button = card.querySelector('.add-btn');
  if (!button) return;

  button.addEventListener('click', () => {
    const name = card.dataset.name || 'Producto';
    const price = Number(card.dataset.price || 0);

    const li = document.createElement('li');
    li.textContent = `${name} - $${price} MXN`;
    cartItems?.appendChild(li);

    count += 1;
    total += price;

    if (cartChip) cartChip.textContent = `Carrito (${count})`;
    if (cartTotal) cartTotal.textContent = `Total: $${total} MXN`;

    button.textContent = 'Agregado';
    button.disabled = true;
    setTimeout(() => {
      button.textContent = 'Agregar al carrito';
      button.disabled = false;
    }, 1000);
  });
});
