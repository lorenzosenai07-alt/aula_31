const containerPai = document.getElementById('content');

const produtos = [
    {
        nome: 'Nike Air Max',
        descricao: 'Tênis confortável para o dia a dia.',
        preco: 'R$ 399,90'
    },
    {
        nome: 'Adidas Run',
        descricao: 'Tênis ideal para caminhadas e corridas.',
        preco: 'R$ 299,90'
    },
    {
        nome: 'Puma Smash',
        descricao: 'Tênis casual e confortável.',
        preco: 'R$ 249,90'
    }
];

produtos.forEach((item) => {
    containerPai.insertAdjacentHTML('beforeend', `
        <div class="produto">
            <h3>${item.nome}</h3>
            <p>${item.descricao}</p>
            <p><strong>${item.preco}</strong></p>
            <button>Comprar</button>
        </div>
    `);
});