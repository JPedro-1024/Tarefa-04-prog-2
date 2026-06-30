function saudarUsuario(nome,idioma = "pt"){
  if(idioma==="pt"){
    console.log("Olá, "+nome+"!")}
  else if(idioma==="en"){
    console.log("Hello, "+nome+"!")
  }
  else if(idioma==="es"){
    console.log("¡Hola, "+nome+"!")
  }
}

saudarUsuario("Mario","en");
saudarUsuario("Luigi","pt");
saudarUsuario("Peach","es");
saudarUsuario("Sonic");