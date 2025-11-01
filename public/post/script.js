
const form = document.getElementById('form');
form.addEventListener('submit', async (e)=>{
  e.preventDefault();
  const payload = {
    nome: document.getElementById('nome').value,
    sobrenome: document.getElementById('sobrenome').value,
    email: document.getElementById('email').value,
    idade: Number(document.getElementById('idade').value) || null,
    telefone: document.getElementById('telefone').value,
    rua: document.getElementById('rua').value,
    bairro: document.getElementById('bairro').value,
    cidade: document.getElementById('cidade').value,
    estado: document.getElementById('estado').value,
    rg: document.getElementById('rg').value,
    cpf: document.getElementById('cpf').value
  };
  const res = await fetch('/api/pessoas', {
    method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(payload)
  });
  if(res.ok){
    const data = await res.json();
    document.getElementById('result').innerText = 'Criado com id ' + data.id;
    form.reset();
  } else {
    document.getElementById('result').innerText = 'Erro: ' + res.status;
  }
});
