// Find every list item that has data attributes.
const foodItems = document.querySelectorAll('.food-list li');
const details = document.querySelector('#item-details');

foodItems.forEach((item) => {
  // dataset turns data-name into item.dataset.name (and likewise for the others).
  const { name, category, color } = item.dataset;
  // Show the item's data when it is clicked or activated from the keyboard.
  const showDetails = () => {
    details.textContent = `${name} is ${color} and belongs to the ${category} category.`;
  };

  item.addEventListener('click', showDetails);
  item.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      showDetails();
    }
  });
});
