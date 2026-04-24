let data = JSON.parse(localStorage.getItem("items")) || [];
let cardsContainer = document.getElementById("cards");

/* عرض العناصر */
function render(){
  cardsContainer.innerHTML = data.map(item => `
    <div class="card">
      <button onclick="deleteItem(${item.id})">X</button>
      <img src="${item.image}" width="100%">
      <h4>${item.name}</h4>
      <p>${item.code}</p>
    </div>
  `).join("");
}

window.onload = render;

/* إضافة */
function addItem(){
  let name = document.getElementById("name").value;
  let code = document.getElementById("code").value;
  let image = document.getElementById("image").files[0];

  if(!name || !code || !image) return alert("كمل البيانات");

  let reader = new FileReader();

  reader.onload = function(e){
    let item = {
      id: Date.now(),
      name,
      code,
      image: e.target.result
    };

    data.push(item);
    localStorage.setItem("items", JSON.stringify(data));
    render();
  };

  reader.readAsDataURL(image);
}

/* حذف */
function deleteItem(id){
  data = data.filter(i => i.id !== id);
  localStorage.setItem("items", JSON.stringify(data));
  render();
}