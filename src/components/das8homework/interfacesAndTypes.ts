interface User {
  id: number;
  name: string;
  email: string;
  isAdmin?: boolean; 
}

const user1: User = {
  id: 1,
  name: "Hakob Melkonyan",
  email: "hakob@example.com",
  isAdmin: true
};

type Product = {
  name: string;
  price: number;
  inStock: boolean;
};

const product1: Product = {
  name: "Laptop",
  price: 1200,
  inStock: true
};

console.log(user1, product1);
