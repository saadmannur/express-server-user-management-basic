import AddANewProduct from '@/components/AddANewProduct';
import React from 'react';


const getProducts = async () => {
    const res = await fetch("http://localhost:8000/products");
    return res.json();
}

const ProductsPage = async () => {

    const products = await getProducts();
    // console.log(products)

    return (
        <div>
            <h2>All Products: {products.length} </h2>

            <div className='grid grid-cols-3 gap-10'>
                {
                    products.map(product => <div key={product.id} className='border border-pink-800 p-5 mx-auto space-y-5 rounded-2xl'>
                        <h2>Name: {product.name}</h2>
                        <h2>Price: {product.price}</h2>
                        <div className='flex justify-center items-center'>
                            <button className='border shadow bg-pink-800 text-white rounded-2xl p-3'>Buy Now</button>
                        </div>
                    </div>)
                }
            </div>
            <div className='my-10'>
                <AddANewProduct></AddANewProduct>
            </div>
        </div>
    );
};

export default ProductsPage;