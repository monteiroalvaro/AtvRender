
const listEl = document.getElementById('list');
async function renderAll(){
  const res = await fetch('/api/pessoas');
  const data = await res.json();
  renderTable(data);
}
function renderTable(data){
  if(!data.length){ listEl.innerHTML = '<p>Nenhum registro</p>'; return; }
  const rows = data.map(p=>`<tr><td>${p.id}</td><td>${p.nome} ${p.sobrenome||''}</td><td>${p.cpf||''}</td><td>${p.email||''}</td><td>${p.cidade||''}</td></tr>`).join('');
  listEl.innerHTML = `<table><thead><tr><th>ID</th><th>Nome</th><th>CPF</th><th>Email</th><th>Cidade</th></tr></thead><tbody>${rows}</tbody></table>`;
}
document.getElementById('btnall').addEventListener('click', renderAll);
document.getElementById('btnsearch').addEventListener('click', async ()=>{
  const cpf = document.getElementById('cpfsearch').value.trim();
  if(!cpf) return renderAll();
  // json-server supports ?cpf=...
  const res = await fetch('/api/pessoas?cpf=' + encodeURIComponent(cpf));
  const data = await res.json();
  renderTable(data);
});
// initial load
renderAll();
