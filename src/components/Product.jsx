import '../assets/style/Product.css';
import {Link} from "react-router-dom";
import {NavHashLink} from "react-router-hash-link";
import AOS from 'aos';
import React, { useEffect } from 'react';
import 'aos/dist/aos.css';
import b1 from '../assets/images/b1.jpg';
import b2 from '../assets/images/b2.jpg';
import b3 from '../assets/images/b3.jpg';
import b4 from '../assets/images/b4.jpg';
import b5 from '../assets/images/b5.jpg';
import b6 from '../assets/images/b6.jpg';
import b7 from '../assets/images/b7.jpg';
import b8 from '../assets/images/b8.jpg';
import b9 from '../assets/images/b9.jpg';
import b10 from '../assets/images/b10.jpg';
import b11 from '../assets/images/b11.jpg';
import b12 from '../assets/images/b12.jpg';

function Product () {

    const Prod = [
        { id: 1, name: "Date Woman Perfume", img: b1, oldprice: 999, newprice: 565, badge: "44% off" },
        { id: 2, name: "KLUB Man Perfume", img: b2, oldprice: 799, newprice: 549, badge: "32% off" },
        { id: 3, name: "Unisex Scents Gift Set", img: b3, oldprice: 849, newprice: 449, badge: "48% off" },
        { id: 4, name: "Mood Collection Gift Set", img: b4, oldprice: 849, newprice: 549, badge: "36% off" },
        { id: 5, name: "G.O.A.T. Man Perfume", img: b5, oldprice: 799, newprice: 549, badge: "32% off" },
        { id: 6, name: "Night Fever Unisex", img: b6, oldprice: 899, newprice: 449, badge: "51% off" },
        { id: 7, name: "CEO Man Intense", img: b7, oldprice: 1099, newprice: 699, badge: "37% off" },
        { id: 8, name: "Devil Unisex Perfume", img: b8, oldprice: 899, newprice: 449, badge: "51% off" },
        { id: 9, name: "Scorpio Perfume", img: b9, oldprice: 899, newprice: 599, badge: "34% off" },
        { id: 10, name: "Blush Parfum Perfume", img: b10, oldprice: 899, newprice: 565, badge: "38% off" },
        { id: 11, name: "Ocean Man Perfume", img: b11, oldprice: 1099, newprice: 699, badge: "37% off" },
        { id: 12, name: "Hot & Classy Perfume", img: b12, oldprice: 1199, newprice: 749, badge: "38% off" },
    ];

    return (

       <section className='product-sec py-5'>
         <div className='container'>
            <div className='main-top text-center mb-5' data-aos="fade-down">
                    <h2 className='section-title'>Our Luxury Collection</h2>
                    <p className='text-muted'>Explore our range of premium fragrances for every mood.</p>
                </div>
          <div className='row g-4'>
            
      {Prod.map((item) => (
                        <div className='col-lg-3 col-md-6 col-12' key={item.id}
                        data-aos="fade-up" 
                            >
                            <div className='card h-100 product-card'>

                                <div className='badge-tag'>{item.badge}</div>
                                
                                <div className='img-container'>
                                    <img src={item.img} className='card-img-top p-3' alt={item.name} />
                                </div>

                                <div className='card-body text-center'>
                                    <h6 className='product-name'>{item.name}</h6>
                                    <div className='price-sec my-2'>
                                        <span className='old-price text-decoration-line-through me-2 text-muted'>
                                            ₹{item.oldprice}
                                        </span>
                                        <span className='new-price fw-bold text-dark'>
                                            ₹{item.newprice}
                                        </span>
                                    </div>
                                    <button className='btn-add-cart w-100 mt-2'>Add to Cart</button>
                                </div>
                            </div>
                        </div>
                    ))}

          </div>
         </div>
       </section>

)
}

export default Product;