import React from 'react'
import "./header.css"

export const Header = () => {
    return (
        <div>
            <header>
                <div className='logo'>
                    <h1 className='fw-bolder'>Rhythmix</h1>
                </div>
                <nav>
                    <ul className='m-0'>
                        <li className='fw-bold fs-5'>Home</li>
                        <li className='fw-bolder fs-5'>About</li>
                        <li className='fw-bolder fs-5'>Shop</li>
                        <li className='fw-bolder fs-5'>Contact</li>
                    </ul>
                </nav>
                <div className='properties'>
                    <div className='search'>
                        <input type='text' placeholder='Search..' className='ps-4'/>
                        <div className='searchbox'><i className="fa-solid fa-magnifying-glass"></i></div>
                    </div>
                    <i className="fa-brands fa-opencart"></i>
                    <i className="fa-solid fa-arrow-right-from-bracket"></i>
                </div>
            </header>
        </div>

    )
}
