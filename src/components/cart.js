import React from 'react'
import guitar from './images/1.jpg'
import "./cart.css"

export const Cart = () => {

    let productlists = [
        {
            image: guitar,
            productname: "guitar1",
            originalprice: "4000",
            discountprice: "2999",
        },
        {
            image: guitar,
            productname: "guitar2",
            originalprice: "3000",
            discountprice: "1999",
        },
        {
            image: guitar,
            productname: "guitar3",
            originalprice: "5000",
            discountprice: "3999",
        },
    ]

    let show_products;
    if (productlists && productlists.length > 0) {
         show_products = productlists.map((ele,idx) => {
            return <div className="col col-sm-12  col-md-6 col-lg-3  mb-3" key={idx}>

                <div className="card" style={{ width: "250px" }}>
                    <img src={ele.image} className="card-img-top" alt="..." />
                    <div className="card-body bg-dark">
                        <h5 className="card-title text-white">{ele.productname}</h5>
                        <div> <del className='text-white-50'>₹{ele.originalprice}</del> <span className='orange'>₹{ele.discountprice}</span></div>

                        <a href="#" className="btn cartbtn fw-bold bgorange"><i className="fa-brands fa-opencart text-dark fs-5"></i> Add to cart</a>
                    </div>
                </div>


            </div>
        })
    }
    else {
        show_products=<h1 className='text-white'>Cart is empty</h1>
    }

    // let show_products = productlists.map((ele) => {
    //     return <div className="col col-sm-12  col-md-6 col-lg-3  mb-3">

    //         <div className="card" style={{ width: "250px" }}>
    //             <img src={ele.image} className="card-img-top" alt="..." />
    //             <div className="card-body bg-dark">
    //                 <h5 className="card-title text-white">{ele.productname}</h5>
    //                 <div> <del className='text-white-50'>₹{ele.originalprice}</del> <span className='orange'>₹{ele.discountprice}</span></div>

    //                 <a href="#" className="btn cartbtn fw-bold bgorange"><i className="fa-brands fa-opencart text-dark fs-5"></i> Add to cart</a>
    //             </div>
    //         </div>


    //     </div>
    // })

    return (
        <div className="container-fluid d-flex justify-content-center cart py-5">

            <div className="container row  g-4 ">

                {show_products}     {/* dynamic contend added*/}

                {/* <div className="col col-sm-12  col-md-6 col-lg-3  mb-3">

                    <div className="card" style={{ width: "250px" }}>
                        <img src={guitar} className="card-img-top" alt="..." />
                        <div className="card-body bg-dark">
                            <h5 className="card-title text-white">Paul Timmons</h5>
                            <div> <del className='text-white-50'>₹2999</del> <span className='orange'>₹1999</span></div>

                            <a href="#" className="btn cartbtn fw-bold bgorange"><i className="fa-brands fa-opencart text-dark fs-5"></i> Add to cart</a>
                        </div>
                    </div>


                </div>

                <div className="col col-sm-12  col-md-6 col-lg-3  mb-3">

                    <div className="card" style={{ width: "250px" }}>
                        <img src={guitar} className="card-img-top" alt="..." />
                        <div className="card-body bg-dark">
                            <h5 className="card-title text-white">Paul Timmons</h5>
                            <div> <del className='text-white-50'>₹2999</del> <span className='orange'>₹1999</span></div>

                            <a href="#" className="btn cartbtn fw-bold bgorange"><i className="fa-brands fa-opencart text-dark fs-5"></i> Add to cart</a>
                        </div>
                    </div>


                </div>

                <div className="col col-sm-12  col-md-6 col-lg-3  mb-3">

                    <div className="card" style={{ width: "250px" }}>
                        <img src={guitar} className="card-img-top" alt="..." />
                        <div className="card-body bg-dark">
                            <h5 className="card-title text-white">Paul Timmons</h5>
                            <div> <del className='text-white-50'>₹2999</del> <span className='orange'>₹1999</span></div>

                            <a href="#" className="btn cartbtn fw-bold bgorange"><i className="fa-brands fa-opencart text-dark fs-5"></i> Add to cart</a>
                        </div>
                    </div>


                </div>

                <div className="col col-sm-12  col-md-6 col-lg-3  mb-3">

                    <div className="card" style={{ width: "250px" }}>
                        <img src={guitar} className="card-img-top" alt="..." />
                        <div className="card-body bg-dark">
                            <h5 className="card-title text-white">Paul Timmons</h5>
                            <div> <del className='text-white-50'>₹2999</del> <span className='orange'>₹1999</span></div>

                            <a href="#" className="btn cartbtn fw-bold bgorange"><i className="fa-brands fa-opencart text-dark fs-5"></i> Add to cart</a>
                        </div>
                    </div>


                </div>

                <div className="col col-sm-12  col-md-6 col-lg-3  mb-3">

                    <div className="card" style={{ width: "250px" }}>
                        <img src={guitar} className="card-img-top" alt="..." />
                        <div className="card-body bg-dark">
                            <h5 className="card-title text-white">Paul Timmons</h5>
                            <div> <del className='text-white-50'>₹2999</del> <span className='orange'>₹1999</span></div>

                            <a href="#" className="btn cartbtn fw-bold bgorange"><i className="fa-brands fa-opencart text-dark fs-5"></i> Add to cart</a>
                        </div>
                    </div>


                </div>

                <div className="col col-sm-12  col-md-6 col-lg-3  mb-3">

                    <div className="card" style={{ width: "250px" }}>
                        <img src={guitar} className="card-img-top" alt="..." />
                        <div className="card-body bg-dark">
                            <h5 className="card-title text-white">Paul Timmons</h5>
                            <div> <del className='text-white-50'>₹2999</del> <span className='orange'>₹1999</span></div>

                            <a href="#" className="btn cartbtn fw-bold bgorange"><i className="fa-brands fa-opencart text-dark fs-5"></i> Add to cart</a>
                        </div>
                    </div>


                </div>

                <div className="col col-sm-12  col-md-6 col-lg-3  mb-3">

                    <div className="card" style={{ width: "250px" }}>
                        <img src={guitar} className="card-img-top" alt="..." />
                        <div className="card-body bg-dark">
                            <h5 className="card-title text-white">Paul Timmons</h5>
                            <div> <del className='text-white-50'>₹2999</del> <span className='orange'>₹1999</span></div>

                            <a href="#" className="btn cartbtn fw-bold bgorange"><i className="fa-brands fa-opencart text-dark fs-5"></i> Add to cart</a>
                        </div>
                    </div>


                </div>

                <div className="col col-sm-12  col-md-6 col-lg-3  mb-3">

                    <div className="card" style={{ width: "250px" }}>
                        <img src={guitar} className="card-img-top" alt="..." />
                        <div className="card-body bg-dark">
                            <h5 className="card-title text-white">Paul Timmons</h5>
                            <div> <del className='text-white-50'>₹2999</del> <span className='orange'>₹1999</span></div>

                            <a href="#" className="btn cartbtn fw-bold bgorange"><i className="fa-brands fa-opencart text-dark fs-5"></i> Add to cart</a>
                        </div>
                    </div>


                </div>

                <div className="col col-sm-12  col-md-6 col-lg-3  mb-3">

                    <div className="card" style={{ width: "250px" }}>
                        <img src={guitar} className="card-img-top" alt="..." />
                        <div className="card-body bg-dark">
                            <h5 className="card-title text-white">Paul Timmons</h5>
                            <div> <del className='text-white-50'>₹2999</del> <span className='orange'>₹1999</span></div>

                            <a href="#" className="btn cartbtn fw-bold bgorange"><i className="fa-brands fa-opencart text-dark fs-5"></i> Add to cart</a>
                        </div>
                    </div>


                </div>

                <div className="col col-sm-12  col-md-6 col-lg-3  mb-3">

                    <div className="card" style={{ width: "250px" }}>
                        <img src={guitar} className="card-img-top" alt="..." />
                        <div className="card-body bg-dark">
                            <h5 className="card-title text-white">Paul Timmons</h5>
                            <div> <del className='text-white-50'>₹2999</del> <span className='orange'>₹1999</span></div>

                            <a href="#" className="btn cartbtn fw-bold bgorange"><i className="fa-brands fa-opencart text-dark fs-5"></i> Add to cart</a>
                        </div>
                    </div>


                </div>

                <div className="col col-sm-12  col-md-6 col-lg-3  mb-3">

                    <div className="card" style={{ width: "250px" }}>
                        <img src={guitar} className="card-img-top" alt="..." />
                        <div className="card-body bg-dark">
                            <h5 className="card-title text-white">Paul Timmons</h5>
                            <div> <del className='text-white-50'>₹2999</del> <span className='orange'>₹1999</span></div>

                            <a href="#" className="btn cartbtn fw-bold bgorange"><i className="fa-brands fa-opencart text-dark fs-5"></i> Add to cart</a>
                        </div>
                    </div>


                </div>

                <div className="col col-sm-12  col-md-6 col-lg-3  mb-3">

                    <div className="card" style={{ width: "250px" }}>
                        <img src={guitar} className="card-img-top" alt="..." />
                        <div className="card-body bg-dark">
                            <h5 className="card-title text-white">Paul Timmons</h5>
                            <div> <del className='text-white-50'>₹2999</del> <span className='orange'>₹1999</span></div>

                            <a href="#" className="btn cartbtn fw-bold bgorange"><i className="fa-brands fa-opencart text-dark fs-5"></i> Add to cart</a>
                        </div>
                    </div>


                </div> */}









            </div>

        </div>
    )
}
