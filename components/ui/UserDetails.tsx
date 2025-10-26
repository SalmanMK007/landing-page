import React from 'react'
import Image from "next/image";
import Img from "@/public/images/user4.jpg";
import { HiArrowSmRight } from "react-icons/hi";
const UserDetails = () => {
    return (
        <>
            <div className='user-details'>

                <div className="user-details-card">
                    <Image src={Img} alt="logo" className="logo" />
                    <div className="user-details-name">
                        <h3>Dr.Emily Carter</h3>
                        <p>Nutritionist</p>
                    </div>
                </div>
                <HiArrowSmRight />
            </div>
        </>
    )
}

export default UserDetails