import '../assets/style/Home.css';
import {Link} from "react-router-dom";
import {NavHashLink} from "react-router-hash-link";
import AOS from 'aos';
import 'aos/dist/aos.css';
import h1 from '../assets/images/hero1.jpg';
import h2 from '../assets/images/hero2.jpg';
import h3 from '../assets/images/hero3.jpg';
import p1 from '../assets/images/p1.jpg';
import p2 from '../assets/images/p2.jpg';
import p3 from '../assets/images/p3.jpg';
import p4 from '../assets/images/p4.jpg';
import off from '../assets/images/offer.png';
import ig1 from '../assets/images/f1.jpg';
import ig2 from '../assets/images/f2.jpg';
import ig3 from '../assets/images/f3.jpg';
import ig4 from '../assets/images/f4.jpg';
import ig5 from '../assets/images/f5.jpg';

function Home () {

  const product = [
    { id: 1, name: "Luxury Perfume Gift Set For Men", oldprice: 849, newprice: 549, img: p1 },
    { id: 2, name: "White OUD Unisex Perfume", oldprice: 999, newprice: 565, img: p2 },
    { id: 3, name: "OUD Gold Unisex Perfume", oldprice: 1099, newprice: 699, img: p3 },
    { id: 4, name: "CEO Man Perfume", oldprice: 899, newprice: 499, img: p4 }
  ];

    return (

      <>
{/* //   {herosection} */}

       <section className='hero-sec'>
         <div id="carouselExampleAutoplaying" class="carousel slide" data-bs-ride="carousel">
  <div class="carousel-inner">
    <div class="carousel-item active">
      <img src={h1} class="d-block w-100" alt="perfume" />
    </div>
    <div class="carousel-item">
      <img src={h2} class="d-block w-100" alt="perfume" />
    </div>
    <div class="carousel-item">
      <img src={h3} class="d-block w-100" alt="perfume" />
    </div>
  </div>
  <button class="carousel-control-prev" type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide="prev">
    <span class="carousel-control-prev-icon" aria-hidden="true"></span>
    <span class="visually-hidden">Previous</span>
  </button>
  <button class="carousel-control-next" type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide="next">
    <span class="carousel-control-next-icon" aria-hidden="true"></span>
    <span class="visually-hidden">Next</span>
  </button>
</div>
       </section>

      {/* //  {product section} */}

   <section className='prod-sec py-5'>
       <div className='container'>
        <h2 className='section-title' data-aos="fade-up">Our Best Sellers</h2>
            <div className='row g-4'>
             
      {product.map((item) => (
        <div className='col-lg-3 col-md-6 col-12' key={item.id} data-aos="fade-up" data-aos-delay={item.id * 100}>
            <div className='card h-100'>
          <div className='img-container'>
              <img src={item.img} className='card-image' alt={item.name} />
          </div>
          <div className='card-body'>
    <h6 className='card-title'>{item.name}</h6>
     <div className='price-sec d-flex'>
         <span className='old-badge'><i class="bi bi-currency-rupee"></i>{item.oldprice}</span>
         <span className='new-badge'><i class="bi bi-currency-rupee"></i>{item.newprice}</span>
     </div>
     <button className='btn-prd'>Add to Cart</button>
          </div>
            </div>  
        </div>
      ) )} 

            </div>

      <div className='row mt-5'>
            <div className='col-12 text-center'>
                <Link to="/product" className='btn-view-all'>
                    View All
                </Link>
            </div>
        </div>

       </div>
   </section>   

   {/* {offersection} */}

   <section className='offer-sec py-5'>
      <div className='container-fluid p-0'>
         <div className='row g-0'>
             <div className='img-off' data-aos="zoom-out">
           <img src={off} className='img-fluid off-ban' alt="bannerperfume" />
             </div>
         </div>
      </div>
   </section>

   {/* {aboutsec} */}

   <section className='about py-5'>
    <div className='container text-center'>
        <h2 className='section-title' data-aos="fade-up">WHY BELLAVITA?</h2>
        
        <div className='row g-4'>

            <div className='col-lg-3 col-md-6' data-aos="zoom-in" data-aos-delay="100">
                <div className='why-card'>
                    <h5 className='why-title'>CRUELTY FREE</h5>
                    <p className='why-text'>Kindness in every bottle: Our commitment to cruelty-free products.</p>
                </div>
            </div>

            <div className='col-lg-3 col-md-6' data-aos="zoom-in" data-aos-delay="200">
                <div className='why-card'>
                    <h5 className='why-title'>FRAGRANCE FORWARD</h5>
                    <p className='why-text'>Luxurious & imported perfume oils in every product.</p>
                </div>
            </div>

            <div className='col-lg-3 col-md-6' data-aos="zoom-in" data-aos-delay="300">
                <div className='why-card'>
                    <h5 className='why-title'>AFFORDABLE LUXURY</h5>
                    <p className='why-text'>Offering Premium Quality and Elegance at a Reasonable Price.</p>
                </div>
            </div>

            <div className='col-lg-3 col-md-6' data-aos="zoom-in" data-aos-delay="400">
                <div className='why-card'>
                    <h5 className='why-title'>GENDER NEUTRAL</h5>
                    <p className='why-text'>Elevate your self-care routine with bath, body and personal care for all.</p>
                </div>
            </div>
        </div>
    </div>
</section>

{/* {feedsection} */}

<section className='feed-sec'>
    <div className='container-fluid p-0'>
        <div className='row g-0'>
            <div className='col'>
                <img src={ig1} className='insta-img' alt="perfume-1" />
            </div>
            <div className='col'>
                <img src={ig2} className='insta-img' alt="perfume-2" />
            </div>
            <div className='col'>
                <img src={ig3} className='insta-img' alt="perfume-3" />
            </div>
            <div className='col'>
                <img src={ig4} className='insta-img' alt="perfume-4" />
            </div>
            <div className='col'>
                <img src={ig5} className='insta-img' alt="perfume-5" />
            </div>
        </div>
    </div>
</section>

   </>

);
}

export default Home;