//          VARIABLES
const form = document.getElementById('item-form');
const input = document.getElementById('item-input');
const filter = document.getElementById('filter');
const itemList = document.querySelector('ul');
const formBtn = document.querySelector('button');
const clrBtn = document.getElementById('clear');

let editMode = false;

//          FUNCTIONS
function addItem(e) {
  e.preventDefault();
  const formData = new FormData(form);
  const item = formData.get('item');

  if (item != '') {
    addItemToDOM(item);
  } else alert('The input is blank');
}

function updateItemList(e) {
  // check for parent nodes
  if (e.target.parentNode.classList.contains('remove-item')) {
    removeItemFromDOM(e.target.parentNode);
  }
}

function removeItemFromDOM(item) {
  item.parentNode.remove();
}
function addItemToDOM(item) {
  const li = document.createElement('li');
  const button = createButton();
  li.appendChild(document.createTextNode(item));
  li.appendChild(button);
  itemList.appendChild(li);

  input.value = '';
}
function createButton() {
  const button = document.createElement('button');
  button.className = 'remove-item btn-link text-red';

  const icon = document.createElement('i');
  icon.className = 'fa-solid fa-circle-xmark';

  button.appendChild(icon);

  return button;
}
function clearAll(e) {
  e.preventDefault();
  if (confirm('Are you sure you want to clear all items from the list?')) {
    itemList.replaceChildren();
  }
}
function init() {
  //          EVENT LISTENERS
  formBtn.addEventListener('click', addItem);
  itemList.addEventListener('click', updateItemList);
  clrBtn.addEventListener('click', clearAll);
  filter.addEventListener('focus', (e) => {
    filter.style.outline = '2px solid #adc178ff';
  });
  filter.addEventListener('blur', (e) => {
    filter.style.outline = 'none';
  });
}

init();
