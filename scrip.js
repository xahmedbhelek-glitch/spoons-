function login(){
  let pass = document.getElementById("password").value;

  if(pass === "2050"){
    document.getElementById("loginPage").style.display = "none";
    document.getElementById("dashboard").style.display = "block";
  } else {
    alert("كلمة السر غلط");
  }
}

function logout(){
  location.reload();
}