var productName = document.getElementById("productName");
var productPrice = document.getElementById("productPrice");
var productCategory = document.getElementById("productCategory");
var productDescription = document.getElementById("productDescription");
var productImage = document.getElementById("productImage");
var productSearch = document.getElementById("productSearch");

var addBtn = document.getElementById("addBtn");
var updateBtn = document.getElementById("updateBtn");

var temp;

var products = [];

var regex = {
  productName: {
    value: /^[A-Z][a-zA-Z\s]{2,29}$/,
    isValid: false,
  },
  productPrice: {
    value: /^(?:[1-9][0-9]{2,4}|100000)$/,
    isValid: false,
  },
  productCategory: {
    value: /^(tv|mobile|screen|laptop)$/i,
    isValid: false,
  },
  productDescription: {
    value: /^[\w\s.,!?'"()-]{10,200}$/,
    isValid: false,
  },
  productImage: {
    value: /\.(jpg|jpeg|png)$/i,
    isValid: false,
  },
};

if (localStorage.getItem("productsList") !== null) {
  products = JSON.parse(localStorage.getItem("productsList"));
  DisplayProducts(products);
}

function addProduct() {
  var product = {
    id: products.length,
    name: productName.value,
    price: productPrice.value,
    category: productCategory.value,
    description: productDescription.value,
    image: productImage.files[0]?.name,
  };
  products.push(product);

  DisplayProducts(products);
  localStorage.setItem("productsList", JSON.stringify(products));

  clearForm();
  toggleAddBtn();
}

function DisplayProducts(list) {
  var cartona = "";
  for (var i = 0; i < list.length; i++) {
    if (list[i] == null) {
      continue;
    }

    if (productSearch.value == "") {
      list[i].newName = null;
    }

    cartona += `
     <tr>
      <th scope="row">${i + 1}</th>
      <td><img src="images/${
        list[i].image ? list[i].image : "not-found.jpg"
      }" style="width:50px" alt=""></td>
      <td>${list[i].newName ? list[i].newName : list[i].name}</td>
      <td>${list[i].price}</td>
      <td>${list[i].category}</td>
      <td>${list[i].description}</td>
      <td>
        <button class="btn btn-danger" onclick="deleteProduct(${
          list[i].id
        })"><i class="fa-solid fa-trash"></i>Delete</button>
        <button class="btn btn-success" onclick="fillUpdateForm(${
          list[i].id
        })"><i class="fa-solid fa-pen-to-square"></i>Edit</button>
      </td>

    </tr>

    `;
  }
  document.getElementById("myBody").innerHTML = cartona;
}

function deleteProduct(id) {
  products[id] = null;
  DisplayProducts(products);
  localStorage.setItem("productsList", JSON.stringify(products));
  clearSearch();
}

function fillUpdateForm(id) {
  temp = id;
  productName.value = products[id].name;
  productPrice.value = products[id].price;
  productCategory.value = products[id].category;
  productDescription.value = products[id].description;

  addBtn.classList.replace("d-block", "d-none");
  updateBtn.classList.replace("d-none", "d-block");
}

function updateProduct() {
  products[temp].name = productName?.value;
  products[temp].price = productPrice?.value;
  products[temp].category = productCategory?.value;
  products[temp].description = productDescription?.value;
  products[temp].image = productImage.files[0]?.name
    ? productImage.files[0]?.name
    : products[temp].image;

  localStorage.setItem("productsList", JSON.stringify(products));
  DisplayProducts(products);
  updateBtn.classList.replace("d-block", "d-none");
  addBtn.classList.replace("d-none", "d-block");

  clearForm();
  clearSearch();
}

function clearForm() {
  productName.value = "";
  productPrice.value = "";
  productCategory.value = "";
  productDescription.value = "";
  productImage.value = "";

  productName.classList.remove("is-valid");
  productPrice.classList.remove("is-valid");
  productCategory.classList.remove("is-valid");
  productDescription.classList.remove("is-valid");
  productImage.classList.remove("is-valid");

  regex.productName.isValid = false;
  regex.productPrice.isValid = false;
  regex.productCategory.isValid = false;
  regex.productDescription.isValid = false;
}

function searchProducts(term) {
  if (term == "") {
    DisplayProducts(products);
    return;
  }

  var searchTerms = [];
  for (var i = 0; i < products.length; i++) {
    if (products[i]?.name.toLowerCase().includes(term.toLowerCase())) {
      products[i].newName = products[i]?.name
        .toLowerCase()
        .replace(
          term,
          `<span class="text-danger">${term.toLowerCase()}</span>`
        );
      searchTerms.push(products[i]);
    }
  }

  if (searchTerms.length === 0) {
    document.getElementById(
      "myBody"
    ).innerHTML = `<tr><td colspan="7"><h4 class="text-danger my-4"><i class="fa-solid fa-triangle-exclamation fa-lg me-2"></i>No Matches Found</h4></td></tr>`;
  } else {
    DisplayProducts(searchTerms);
  }
}

function clearSearch() {
  productSearch.value = "";
  DisplayProducts(products);
}

function validateProductInputs(input) {
  if (input.id === "productImage") {

    if (!regex.productImage.value.test(input.value)) {
      input.nextElementSibling.classList.replace("d-none", "d-block");
      input.classList.add("is-invalid");
      input.classList.remove("is-valid");
      input.value = "";
      return false;
    }

    input.classList.add("is-valid");
    input.classList.remove("is-invalid");
    input.nextElementSibling.classList.replace("d-block", "d-none");
    return true;
  }

  if (regex[input.id].value.test(input.value)) {
    input.classList.add("is-valid");
    input.classList.remove("is-invalid");
    regex[input.id].isValid = true;
    input.nextElementSibling.classList.replace("d-block", "d-none");
  } else {
    input.classList.add("is-invalid");
    input.classList.remove("is-valid");
    regex[input.id].isValid = false;

    input.nextElementSibling.classList.replace("d-none", "d-block");
  }

  if (input.value == "") {
    input.classList.remove("is-invalid");
    input.nextElementSibling.classList.replace("d-block", "d-none");
  }

  toggleAddBtn();
}

function toggleAddBtn() {
  if (
    regex.productName.isValid == true &&
    regex.productPrice.isValid == true &&
    regex.productCategory.isValid == true &&
    regex.productDescription.isValid == true
  ) {
    addBtn.disabled = false;
  } else {
    addBtn.disabled = true;
  }
}
