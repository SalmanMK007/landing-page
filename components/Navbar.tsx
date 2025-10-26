import React from "react";
import Link from "next/link";
import Image from "next/image";
import Img from "@/public/images/logo.png";
import { FaUserPlus } from "react-icons/fa6";


const Navbar = () => {
    return (
        <>
            <header className='navbar'>
                <div className="container">
                    <div className="main-navbar">
                        <Link href="/">
                            <Image src={Img} alt="logo" className="logo" />
                        </Link>
                        <Link className="nav_links" href="/"> Home</Link>
                        <Link className="nav_links" href="/"> About Us</Link>
                        <Link className="nav_links" href="/"> contact</Link>
                        <Link href="/" className="join-btn"> join us <FaUserPlus /></Link>
                    </div>
                </div>
            </header>
        </>
    )
}

export default Navbar