class produto{
    constructor(nome, preço){
        this.nome = nome
        this.preco = preco
  }
}

class carrinho{
    constructor(){
        this.produtos = []
    }

    adicionarProduto(produto){
        this.produtos.push(produto)
    }
    listarProdutos() {
        return this.produtos
    }
    calcular Total() {
return this.produtos.reduce((total, p) => total + p.preco, 0)
    }
}

class pagamento{

}

class pedido{

}

class cliente{
    
}