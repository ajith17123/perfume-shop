import '../assets/style/Nav.css';
import {Link} from "react-router-dom";
import {NavHashLink} from "react-router-hash-link";
import AOS from 'aos';
import 'aos/dist/aos.css';

function Nav () {

    return (

   <section className='nav-sec sticky-top'>
    <nav className='navbar navbar-dark bg-dark py-3'>
        <div className='container-fluid px-lg-5 d-flex flex-column'>
            
            <div className='d-flex align-items-center justify-content-between w-100'>
      
                <button 
                    className='navbar-toggler d-lg-none'
                    type='button'
                    data-bs-target="#memory"
                    data-bs-toggle="offcanvas"
                >
                    <span className='navbar-toggler-icon'></span>
                </button>

                <Link className="navbar-brand mx-auto ms-lg-auto me-lg-auto" to="/">Bellavita</Link>

                <div className='nav-icons d-flex gap-3'>
                    <Link to="/login" className="nav-link text-white">
                        <i className="bi bi-person fs-4"></i>
                    </Link>
                    <Link to="/" className="nav-link text-white">
                        <i className="bi bi-cart4 fs-4"></i>
                    </Link>
                </div>
            </div>

            <div className='collapse d-none d-lg-block w-100'>
                <ul className='navbar-nav flex-row gap-4 justify-content-center w-100'>
                    <li className='nav-item'><Link className="nav-link" to="/">HOME</Link></li>
                    <li className='nav-item'><Link className="nav-link" to="/product">PERFUMES</Link></li>
                    <li className='nav-item'><Link className="nav-link" to="/about">OUR STORY</Link></li>
                    <li className='nav-item'><Link className="nav-link" to="/login">ACCOUNT</Link></li>
                </ul>
            </div>

            <div className='offcanvas offcanvas-start bg-dark text-white' id='memory' tabIndex="-1">
                <div className='offcanvas-header'>
                    <h5 className='offcanvas-title'>Bellavita</h5>
                    <button type='button' className='btn-close btn-close-white' data-bs-dismiss="offcanvas" aria-label='close'></button>
                </div>
                <div className='offcanvas-body'>
                    <ul className='navbar-nav justify-content-end flex-grow-1 pe-3'>
                        <li className='nav-item'><Link className="nav-link" to="/">Home</Link></li>
                        <li className='nav-item'><Link className="nav-link" to="/login">Login</Link></li>
                        <li className='nav-item'><Link className="nav-link" to="/about">Who We Are</Link></li>
                        <li className='nav-item'><Link className="nav-link" to="/contact">Contact</Link></li>
                        
                        <hr className="text-white-50" />
                        
                        <li className='nav-item'><Link className="nav-link" to="/">Track Order</Link></li>
                        <li className='nav-item'><Link className="nav-link" to="/">FAQs</Link></li>
                        <li className='nav-item'><Link className="nav-link" to="/">Order Summary</Link></li>
                        <li className='nav-item'><Link className="nav-link" to="/">Cancel Order</Link></li>
                        <li className='nav-item'><Link className="nav-link" to="/">Help</Link></li>
                    </ul>
                </div>
            </div>

        </div>
    </nav>
</section>

)
}

export default Nav;
