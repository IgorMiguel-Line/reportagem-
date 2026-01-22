function toggleContext() {
    const contexto = document.getElementById('contexto-historico');
    const btn = document.querySelector('.btn-toggle');
    
    if (contexto.style.display === 'block') {
        contexto.style.display = 'none';
        btn.innerText = 'Ver Contexto Histórico';
    } else {
        contexto.style.display = 'block';
        btn.innerText = 'Ocultar Contexto';
    }
}