import { Given, When, Then, After } from '@wdio/cucumber-framework'
import ProductsPage from '../pageobjects/products.page'
import ProductDetailsPage from '../pageobjects/product_details.page'
import CartPage from '../pageobjects/cart.page'

After(async () => {
    // finalização criada para otimizar a execução em cloud
    await driver.terminateApp('com.saucelabs.mydemoapp.android')
    await driver.activateApp('com.saucelabs.mydemoapp.android')
})

Given('que estou na tela de Produtos', async () => {
    // Talvez precise de uma pausa na abertura
    await expect(ProductsPage.titulo_secao).toBeDisplayed()        // Está visivel?
    await expect(ProductsPage.titulo_secao).toHaveText('Products') // Está escrito Products?
})

When('na {string} seleciono o produto na posicao {string}', async (rolagem, index) => {
    await ProductsPage.arrasta_para_cima(rolagem)
    await ProductsPage.clicar_no_produto(index)
})

Then('verifico o {string} e o {string}', async (produto, preco) => {
    await expect(ProductDetailsPage.titulo_produto).toHaveText(produto)
    await expect(ProductDetailsPage.preco_produto).toHaveText(preco)
})

When('adiciono o produto no carrinho', async () => {
    await ProductDetailsPage.arrasta_para_cima(1) // arrasta uma vez para cima
    await ProductDetailsPage.botao_adicionar_no_carrinho.click() 
})

Then('exibe o numero 1 no icone do carrinho', async () => {
    // tem o nº 1 no icone do carrinho (dentro do circulo)
    await expect(ProductDetailsPage.icone_carrinho).toHaveText('1')
})

When('clico no carrinho', async () => {
    await ProductDetailsPage.icone_carrinho.click()
})

Then('verifico o {string} e o {string} no carrinho', async (produto, preco) => {
    await expect(CartPage.titulo_produto).toHaveText(produto)
    await expect(CartPage.preco_produto).toHaveText(preco)
})