import React from 'react'
import Image from "next/image";
import Img from "@/public/images/user.jpg";
import Img2 from "@/public/images/user2.jpg";
import Img3 from "@/public/images/user3.jpg";

const Users = () => {
    return (
        <>
            <div className="user-main">
                <div className="user-img">
                    <Image src={Img} alt="usern 1" />
                </div>
                <div className="user-img">
                    <Image src={Img2} alt="usern 1" />
                </div>
                <div className="user-img">
                    <Image src={Img3} alt="usern 1" />
                </div>
                <div className="user-img-span">
                    <span>+39</span>
                </div>
            </div>
        </>
    )
}

export default Users