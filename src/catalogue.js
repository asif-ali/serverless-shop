const products = [
    {
        id: "p1",
        name: "Black Mini Dress",
        pricePence: 2500,
        stock: 12 
    },
    {
        id: "p2",
        name: "Red Mini Dress",
        pricePence: 3199,
        stock: 12 
    },
    {
        id: "p3",
        name: "Orange Mini Dress",
        pricePence: 2995,
        stock: 12 
    },
    {
        id: "p4",
        name: "Purple Mini Dress",
        pricePence: 1999,
        stock: 1 
    },
    {
        id: "p5",
        name: "Pink Mini Dress",
        pricePence: 2350,
        stock: 0 
    }
];

export function getProductById(id) {
    return products.find((product) => product.id === id);
}

export function getInStockProducts() {
    return products.filter((product) => product.stock > 0);
}