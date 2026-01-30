//Login
document.querySelector('#loginForm').addEventListener('submit', async (e) => {
  e.preventDefault();

  const email = document.querySelector('#email').value;
  const senha = document.querySelector('#senha').value;

  const resposta = await fetch('http://localhost:3000/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, senha })
  });

  const data = await resposta.json();

  if (resposta.ok) {
    alert(data.message);
    // redireciona para o index.html após login bem-sucedido
    window.location.href = "index.html";
  } else {
    alert(data.message);
  }
});


//Cadastro do modal

document.querySelector('#btnRegistrar').addEventListener('click', async () => {
  const nome = document.querySelector('#nomeCadastro').value;
  const email = document.querySelector('#emailCadastro').value;
  const senha = document.querySelector('#senhaCadastro').value;
  const confirmar = document.querySelector('#confirmarSenhaCadastro').value;

  if (senha !== confirmar) {
    alert('As senhas não coincidem!');
    return;
  }

  try {
    const resposta = await fetch('http://localhost:3000/cadastro', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nome, email, senha })
    });

    const data = await resposta.json();

    if (resposta.ok) {
      alert(data.message);
      if (resposta.ok) {
  alert(data.message);

  const modalEl = document.getElementById('modalCadastro');
  if (modalEl) {
    let modalInstance = bootstrap.Modal.getInstance(modalEl);

    // Se ainda não existir uma instância, cria uma
    if (!modalInstance) {
      modalInstance = new bootstrap.Modal(modalEl);
    }

    modalInstance.hide();

    // Fail-safe: remove manualmente backdrop e bloqueios do body
    setTimeout(() => {
      document.body.classList.remove('modal-open');
      document.querySelectorAll('.modal-backdrop').forEach(el => el.remove());
      modalEl.style.display = 'none';
    }, 300);
  }
}

    } else {
      alert(data.message);
    }
  } catch (err) {
    console.error(err);
    alert('Erro ao cadastrar usuário!');
  }
});

