(function() {
    'use strict';

    window.onload = () => {
        const trigger = document.getElementById('sidebar-trigger');
        const menu = document.getElementById('sidebar-menu');
        const overlay = document.getElementById('menu-overlay');
        const commitBtn = document.getElementById('btn-commit');
        const statusMsg = document.getElementById('status-msg');
        const listaHist = document.getElementById('lista-historico');
        const totalDoc = document.getElementById('valor-total-dia');

        
        const toggleMenu = () => {
            menu.classList.toggle('active');
            overlay.style.display = menu.classList.contains('active') ? 'block' : 'none';
        };

        trigger.onclick = toggleMenu;
        overlay.onclick = toggleMenu;

            const atualizarInterface = () => {
            const dados = JSON.parse(localStorage.getItem('vendas_sophistique')) || [];
            listaHist.innerHTML = dados.map(item => `
                <div style="display:flex; justify-content:space-between; padding:8px 0; border-bottom:1px solid #222;">
                    <span>${item.nome}</span><span>R$ ${item.valor}</span>
                </div>
            `).join('');

            const total = dados.reduce((acc, curr) => acc + parseFloat(curr.valor.replace(',', '.') || 0), 0);
            totalDoc.innerText = `R$ ${total.toLocaleString('pt-BR', {minimumFractionDigits: 2})}`;
        };

        atualizarInterface();

        
        
        commitBtn.onclick = function() {
            const nome = document.getElementById('field-customer').value;
            const valor = document.getElementById('field-amount').value;

            if (nome && valor) {
                const dados = JSON.parse(localStorage.getItem('vendas_sophistique')) || [];
                dados.push({ nome, valor });
                localStorage.setItem('vendas_sophistique', JSON.stringify(dados));

                atualizarInterface();
                statusMsg.style.opacity = "1";
                statusMsg.innerText = "VALOR SALVO!";
                
                setTimeout(() => {
                    statusMsg.style.opacity = "0";
                    document.getElementById('field-customer').value = "";
                    document.getElementById('field-amount').value = "";
                }, 1500);
            }
        };

        document.getElementById('btn-clock-in').onclick = () => {
            document.getElementById('label-arrival').innerText = new Date().toLocaleTimeString('pt-BR');
        };
    };
})();
