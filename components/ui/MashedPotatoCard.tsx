import React from 'react'
import Image from "next/image";
import Img from "@/public/images/potato.png";
import { FaFireFlameCurved } from "react-icons/fa6";

const MashedPotatoCard = () => {
    return (
        <>
            <div className="mashed-potato">
                <div className="mashed-potato-img">
                    <Image src={Img} alt="potato"  />
                </div>
                <div className="mashed-potato-content">
                    <p>Mashed Potato</p>
                    <ul>
                        <li>
                            <p><FaFireFlameCurved />  390 kcal</p>
                        </li>
                        <li>
                            <p><FaFireFlameCurved />  390 kcal</p>
                        </li>
                        <li>
                            <p><FaFireFlameCurved />  390 kcal</p>
                        </li>
                    </ul>
                </div>
            </div>
        </>
    )
}

export default MashedPotatoCard