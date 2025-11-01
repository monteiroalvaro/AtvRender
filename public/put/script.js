
const loadBtn = document.getElementById('load');
const form = document.getElementById('form');
loadBtn.addEventListener('click', async ()=>{
  const id = document.getElementById('id').value.trim();
  if(!id) return alert('Informe o id');
  const res = await fetch('/api/pessoas/' + id);
  if(res.ok){
    const p = await res.json();
    form.style.display='block';
    document.getElementById('nome').value=p.nome||'';
    document.getElementById('sobrenome').value=p.sobrenome||'';
    document.getElementById('email').value=p.email||'';
    document.getElementById('cpf').value=p.cpf||'';
    form.dataset.id = id;
  } else {
    alert('Não encontrado');
  }
});
form.addEventListener('submit', async (e)=>{
  e.preventDefault();
  const id = form.dataset.id;
  const payload = {
    nome: document.getElementById('nome').value,
    sobrenome: document.getElementById('sobrenome').value,
    email: document.getElementById('email').value,
    cpf: document.getElementById('cpf').value
  };
  const res = await fetch('/api/pessoas/' + id, {method:'PUT', headers:{'Content-Type':'application/json'}, body:JSON.stringify(payload)});
  if(res.ok){ document.getElementById('msg').innerText = 'Atualizado.'; } else { document.getElementById('msg').innerText = 'Erro: '+res.status; }
});
