// let usuario = null; 
// aaaaaaaaaa
// function navegar(tela) {
//   const login = document.getElementById('login');
//   const cadastro = document.getElementById('cadastrar');

//   if (tela === 'login') {
//     login.style.display = 'block';
//     cadastro.style.display = 'none';
//     limparCadastro()
//   } else if (tela === 'cadastrar') {
//     login.style.display = 'none';
//     cadastro.style.display = 'block';
//     limparCadastro()
//   }
// }

// function limparLogin() {
//   document.getElementById('email-login').value = "";
//   document.getElementById('login-login').value = "";
//   document.getElementById('senha-login').value = "";
// }

// function limparCadastro() {
//   document.getElementById('login-cadastro').value = "";
//   document.getElementById('email-cadastro').value = "";
//   document.getElementById('email-cadastro2').value = "";
//   document.getElementById('senha-cadastro').value = "";
//   document.getElementById('senha-cadastro2').value = "";
// }


// function cadastrar(event) {
//   event.preventDefault(); // evita reload da página

//   const login = document.getElementById('login-cadastro').value;
//   const email = document.getElementById('email-cadastro').value;
//   const email2 = document.getElementById('email-cadastro2').value;
//   const senha = document.getElementById('senha-cadastro').value;
//   const senha2 = document.getElementById('senha-cadastro2').value;

//   if (!login || !email || !email2 || !senha || !senha2) {
//     alert("Preencha todos os campos!");
//     return;
//   }

//   if (email !== email2) {
//     alert("Os emails não coincidem!");
//     return;
//   }

//   if (senha !== senha2) {
//     alert("As senhas não coincidem!");
//     return;
//   }

//   usuario = { login, email, senha };
//   alert("Cadastro realizado com sucesso! Agora você pode fazer login.");
//   navegar('login');
// }

// function entrar(event) {
//   event.preventDefault();

//   const email = document.getElementById('email-login').value;
//   const login = document.getElementById('login-login').value;
//   const senha = document.getElementById('senha-login').value;

//   if (!usuario) {
//     alert("Você não possui cadastro! Vá para a tela de cadastro.");
//     navegar('cadastrar');
//     return;
//   }

//   if (usuario.email === email && usuario.login === login && usuario.senha === senha) {
//     alert("Login realizado com sucesso!");
//   } else {
//     alert("Credenciais incorretas!");
//   }
// }


let usuario = null; // aqui vai guardar o cadastro

function navegar(tela) {
  const login = document.getElementById('login');
  const cadastro = document.getElementById('cadastrar');

  if (tela === 'login') {
    login.style.display = 'block';
    cadastro.style.display = 'none';
    limparCadastro();
  } else if (tela === 'cadastrar') {
    login.style.display = 'none';
    cadastro.style.display = 'block';
    limparLogin();
  }
}

function limparLogin() {
  document.getElementById('email-login').value = "";
  document.getElementById('login-login').value = "";
  document.getElementById('senha-login').value = "";
}

function limparCadastro() {
  document.getElementById('login-cadastro').value = "";
  document.getElementById('email-cadastro').value = "";
  document.getElementById('email-cadastro2').value = "";
  document.getElementById('senha-cadastro').value = "";
  document.getElementById('senha-cadastro2').value = "";
}

function cadastrar(event) {
  event.preventDefault();

  const login = document.getElementById('login-cadastro').value;
  const email = document.getElementById('email-cadastro').value;
  const email2 = document.getElementById('email-cadastro2').value;
  const senha = document.getElementById('senha-cadastro').value;
  const senha2 = document.getElementById('senha-cadastro2').value;

  if (!login || !email || !email2 || !senha || !senha2) {
    alert("Preencha todos os campos!");
    return;
  }

  if (email !== email2) {
    alert("Os emails não coincidem!");
    return;
  }

  if (senha !== senha2) {
    alert("As senhas não coincidem!");
    return;
  }

  usuario = { login, email, senha };
  alert("Cadastro realizado com sucesso! Agora você pode fazer login.");
  navegar('login');
}

function entrar(event) {
  event.preventDefault();

  const email = document.getElementById('email-login').value;
  const login = document.getElementById('login-login').value;
  const senha = document.getElementById('senha-login').value;

  if (!usuario) {
    alert("Você não possui cadastro! Vá para a tela de cadastro.");
    navegar('cadastrar');
    return;
  }

  if (usuario.email === email && usuario.login === login && usuario.senha === senha) {
    alert("Login realizado com sucesso!");
  } else {
    alert("Credenciais incorretas!");
  }
}

// === AQUI É A MUDANÇA ===
document.getElementById("form-login").addEventListener("submit", entrar);
document.getElementById("form-cadastro").addEventListener("submit", cadastrar);

// document.querySelector(".botoes-login button:nth-child(1)")
//   .addEventListener("click", function(e) {
//     e.target.focus();
// });

