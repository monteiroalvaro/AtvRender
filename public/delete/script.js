
document.getElementById('btn').addEventListener('click', async ()=>{
  const id = document.getElementById('id').value.trim();
  if(!id) return alert('Informe o id');
  const res = await fetch('/api/pessoas/' + id, {method:'DELETE'});
  if(res.ok){ document.getElementById('msg').innerText='Excluído'; } else { document.getElementById('msg').innerText='Erro: '+res.status; }
});
