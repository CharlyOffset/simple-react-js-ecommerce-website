import React from 'react'
import axios from 'axios';
import { useEffect, useState } from 'react';
// import './header.css';
// import { products } from '../starting-code/data/products';
import { formatMoney } from '../../utils/money';
import { ProductsGrid } from './productGrid';
import './HomePage.css'
import Header from '../../components/Header';

const HomePage = ({ cart, loadCart }) => {
    // fetch('http://localhost:3000/api/products')
    //     .then((response) => {
    //         return response.json();
    //     }).then((data) => {
    //         console.log(data);
    //     });

    const [products, setProducts] = useState([]);
    

    useEffect(() => {
        const getHomeData = async () => {
            const response = await axios.get('/api/products')
            setProducts(response.data);
        }
        getHomeData();
    }, [])
  return (
    <div>
        <Header cart={cart}/>

        <div className="home-page">
            <ProductsGrid products={products} loadCart={loadCart}/>
        </div>
    </div>
  )
}

export default HomePage;
