export class CartPage {
  constructor(page) {
    this.page = page;
  }

  async addProduct(name) {
    // BEGIN
    await this.page.getByRole('link', { name }).first().click()
    await this.page.getByRole('heading', { level: 1, name }).waitFor()
    await this.page.getByRole('button', { name: 'Add to cart' }).click()
    // END
  }

  async open() {
    // BEGIN
    await this.page.getByRole('link', { name: 'Cart', exact: true }).click()
    // END
  }

  async removeProduct(name) {
    // BEGIN
    const productRow = this.page
      .getByRole('listitem')
      .filter({ has: this.page.getByRole('heading', { name, exact: true }) })
      .filter({ has: this.page.getByRole('button', { name: 'Delete' }) })

    await productRow.getByRole('button', { name: 'Delete' }).click()
    // END
  }

  async clear() {
    // BEGIN
    await this.page.getByRole('button', { name: 'Clear cart' }).click()
    // END
  }
}
