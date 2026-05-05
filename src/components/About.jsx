import '../assets/style/About.css';
import {Link} from "react-router-dom";
import {NavHashLink} from "react-router-hash-link";
import AOS from 'aos';
import 'aos/dist/aos.css';
import about1 from '../assets/images/ab.jpg';


function About () {

    return (

    <>

    {/* {aboutsection} */}
    
<section className='about-sec py-5'>
   <div className='container'>
        <h2 className='section-title' data-aos="fade-up">Who We Are</h2>
        <div className='row align-items-center'>
           
             <div className='col-md-6 mb-4 mb-md-0' data-aos="fade-right">
              <img src={about1} alt="About Us" className='img-fluid about-img' />
            </div>

            <div className='col-md-6' data-aos="fade-left">
              <p className='about-para'>
  At Bellavita, we craft more than just fragrances; we capture emotions in every bottle. 
  Our journey started with a simple passion for luxury scents that are accessible to everyone. 
  Each perfume is a blend of artisanal craftsmanship and modern elegance.
  We meticulously source the finest ingredients from around the globe to ensure a long-lasting and enchanting presence. 
  Our goal is to create a signature scent for every individual, turning everyday moments into extraordinary memories. 
  With a commitment to sustainability and ethical practices, we bring you luxury that feels as good as it smells. 
  Discover the art of fine perfumery and let your scent tell the story of who you truly are.
</p>
            </div>

        </div>
   </div>
</section>

{/* {missionviss} */}

<section className='mis-sec py-5'>
   <div className='container'>
       <div className='row g-4'>
           
         <div className='col-md-6 col-12' data-aos="zoom-in" data-aos-delay="200">
             <div className='mv-card text-center'>
                <h3>Our Mission</h3>
                <p>To redefine the luxury fragrance experience by providing high-quality, cruelty-free perfumes that empower individuality and confidence.</p>
              </div>
         </div>

         <div className='col-md-6 col-12' data-aos="zoom-in" data-aos-delay="400">
              <div className='mv-card text-center'>
                <h3>Our Vision</h3>
                <p>To become a global leader in the perfumery industry, known for innovation, sustainability, and timeless elegance in every scent we create.</p>
              </div>
         </div>

       </div>
   </div>
</section>

{/* {getintouch} */}

<section className='cont-sec py-5'>
   <div className='container'>
       <div className='row justify-content-center'>
           
           <div className='col-md-6' data-aos="flip-up">
              <div className='contact-card'>
                <h2 className='section-title text-center mb-4'>Get In Touch</h2>
                <form>
                  <div className='mb-3'>
                    <input type="text" className='form-control custom-input' placeholder="Name" required />
                  </div>
                  <div className='mb-3'>
                    <input type="email" className='form-control custom-input' placeholder="Email" required />
                  </div>
                  <div className='mb-3'>
                    <textarea className='form-control custom-input' rows="4" placeholder="Message" required></textarea>
                  </div>
                  <button type="submit" className='btn-contact w-100'>Send Message</button>
                </form>
              </div>
            </div>

       </div>
   </div>
</section>

{/* {mapsec} */}

<section className='map-sec py-5'>
  <div className='container-fluid p-0'>
          <div className='col-12' data-aos="fade-up">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3886.855018693725!2d80.2424564!3d13.0448911!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a5266477e641743%3A0xc48e69d7a2267b!2sBelovita!5e0!3m2!1sen!2sin!4v1715000000000" 
              width="100%" height="450" style={{border:0}} allowFullScreen="" loading="lazy">
            </iframe>
          </div>
        </div>
</section>

{/* {statsec} */}

<section className='stat-sec py-5' data-aos="fade-up">
   <div className='container'>
          <div className='row text-center'>
            <div className='col-md-4 mb-3' data-aos="zoom-in" data-aos-delay="100">
              <a href="https://wa.me/919876543210" target="_blank" rel="noreferrer" className='contact-link'>
                <i className="bi bi-whatsapp"></i> WhatsApp
              </a>
            </div>
            <div className='col-md-4 mb-3' data-aos="zoom-in" data-aos-delay="200">
              <a href="tel:+919876543210" className='contact-link'>
                <i className="bi bi-telephone"></i> Call Us
              </a>
            </div>
            <div className='col-md-4' data-aos="zoom-in" data-aos-delay="300">
              <a href="mailto:info@belovita.com" className='contact-link'>
                <i className="bi bi-envelope"></i> Mail Us
              </a>
            </div>
          </div>
        </div>
</section>

    </>

)
}

export default About;