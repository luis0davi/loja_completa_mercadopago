document.addEventListener("click", function(e){
  if(e.target && e.target.classList && e.target.classList.contains("cart-link")){
    e.preventDefault();
    document.getElementById("cart-drawer").classList.toggle("open");
  }
});
