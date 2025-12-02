import express from 'express';
const app = express();
app.get('/api/products', (req, res)=>{
   const products = 
[
  {
    id: 1,
    name: 'chair wooden',
    price: 80,
  },
  {
    id: 2,
    name: 'sofa leather',
    price: 500,
  },
  {
    id: 3,
    name: 'bookshelf oak',
    price: 200,
  },
  {
    id: 4,
    name: 'lamp desk',
    price: 50,
  },
  {
    id: 5,
    name: 'table polyster',
    price: 150,
  },
  {
    id: 6,
    name: 'dining set',
    price: 350,
  },
  {
    id: 7,
    name: 'metal box',
    price: 120,
  },
  {
    id: 8,
    name: 'stool plastic',
    price: 40,
  },
  {
    id: 9,
    name: 'cupboard steel',
    price: 250,
  },
  {
    id: 10,
    name: 'bed king size',
    price: 800,
  }
]

// http://localhost:3000/api/products?search=wooden

if (req.query.search){
 const filterProducts = products.filter(product => product.name.includes(req.query.search))
 res.send(filterProducts);
 return;
}

  setTimeout(() => {
      res.send(products);
  }, 3000)
}
)

const port = process.env.PORT || 3000;

app.listen(port, () =>{
    console.log(`Server running on port ${port}`);
});