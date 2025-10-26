import React from 'react'
import SectionName from '../SectionName'
import Users from '../ui/Users'
import ReportCard from '../ui/ReportCard'
import MashedPotatoCard from '../ui/MashedPotatoCard'
import UserDetails from '../ui/UserDetails'
import Image from "next/image";
import Img from "@/public/images/hero-img.jpg";
import { HiArrowSmRight } from "react-icons/hi";


const Hero = () => {
    return (
        <>
            <section className='hero-section'>
                <div className="container">
                    <div className="center row">
                        <div className="col-md-5">
                            <div className="hero-content-area">
                                <SectionName subtitle="Nutrition Assistant" title="A Simplified way to start " title2="" highlighttitle="Losing Weight." content="Lorem ipsum dolor sit amet consectetur adipisicing elit. Atque assumenda quibusdam voluptates consectetur iusto aliquam sit unde nemo" />
                                <Users />
                                <div className="input-group">
                                    <input type="text" placeholder="Hi Nutribot..." />
                                    <button className="send-btn">
                                        <HiArrowSmRight />
                                    </button>
                                </div>
                                <div className="hero-content-footer">
                                    <button className="custom-btn">Nutrition</button>
                                    <button className="custom-btn">Healthy Food</button>
                                    <button className="custom-btn">Consultation</button>
                                    <button className="custom-btn">+32 Topic</button>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-2">
                            <div className="today-report">
                                <ReportCard />
                                <MashedPotatoCard />
                            </div>
                        </div>
                        <div className="col-md-5">
                            <div className="hero-img-area">
                                <div className="mask-container">
                                    <Image src={Img} alt="User" className="masked-img" />
                                </div>
                                <div className="hero-img-area-card">
                                    <UserDetails />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default Hero