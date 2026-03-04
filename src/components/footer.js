import React from 'react'
import "./footer.css"

export const Footer = () => {
    return (
        <div className='container-fluid footer py-5'>

            <div className="container">
                <div className="row">
                    <div className="col d-flex flex-column align-items-start">
                        <h2 className='orange'>Rhythmix</h2>
                        <p className='text-start text-white-50'>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis.</p>
                        <div className='apps'>


                            <div className="boxes d-flex gap-3 mb-md-0 mb-4">
                                <div className="app border p-2"><a href="https://www.facebook.com/" target="_blank"><i
                                    className="fa-brands fa-facebook "></i></a></div>
                                <div className="app border p-2"><a href="https://x.com/i/flow/single_sign_on"
                                    target="_blank"><i className="fa-brands fa-twitter "></i></a></div>
                                <div className="app border p-2"><a href="https://www.instagram.com/?hl=en"
                                    target="_blank"><i className="fa-brands fa-instagram "></i></a></div>
                                <div className="app border p-2"><a href="https://www.youtube.com" target="_blank"><i
                                    className="fa-brands fa-youtube "></i></a></div>
                            </div>

                        </div>
                    </div>
                    <div className="col d-flex flex-column align-items-start">
                        <h2 className='orange'>Other Pages</h2>
                        <p className='text-start text-white-50'>Home</p>
                        <p className='text-start text-white-50'>About</p>
                        <p className='text-start text-white-50'>Shop</p>
                        <p className='text-start text-white-50'>Contact</p>
                    </div>
                    <div className="col d-flex flex-column align-items-start">
                        <h2 className='orange'>Quick Link</h2>
                        <p className='text-start text-white-50'>Returns and & Refunds</p>
                        <p className='text-start text-white-50'>Order Tracking</p>
                        <p className='text-start text-white-50'>Cart</p>
                        <p className='text-start text-white-50'>Careers</p>
                    </div>
                    <div className="col d-flex flex-column align-items-start store">
                        <h2 className='orange'>Our Store</h2>
                        <p className='text-start text-white-50'><i className="fa-solid fa-location-dot orange"></i>Guziliyamparai, karur-Dindigul road, Dindigul-624 703</p>
                        <p className='text-start text-white-50'><i className="fa-regular fa-clock orange"></i>09 AM - 10 PM , Monday - Saturday</p>
                        <p className='text-start text-white-50'><i className="fa-solid fa-phone orange"></i>+62 345 678 890</p>
                        <p className='text-start text-white-50'><i className="fa-solid fa-envelope orange"></i>Rhythmix@domain.com</p>
                    </div>


                </div>
            </div>

        </div>
    )
}
