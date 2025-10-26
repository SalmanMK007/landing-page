"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCoverflow, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import SectionName from '../SectionName'
import { MdFreeBreakfast } from "react-icons/md";
import { FaFireFlameCurved } from "react-icons/fa6";
import { IoSunny } from "react-icons/io5";
import { BsClipboardDataFill } from "react-icons/bs";
import MashedPotatoCard from '../ui/MashedPotatoCard';
import ReportCard from '../ui/ReportCard';
import UserDetails from '../ui/UserDetails';
import NutritionBarChart from '../NutritionBarChart';
import Image from "next/image";
import Img from "@/public/images/pngegg.png";
import Img2 from "@/public/images/img12.webp";




const NutritionTracking = () => {
    return (
        <>
            <section className="nutrition-tracking">
                <div className="container">
                    <div className="row">
                        <div className="col-md-7">
                            <SectionName title='Effortless' highlighttitle='Nutrition Tracking, ' title2='Tailored For You' subtitle='Smart AI That Gets You!' content='Lorem ipsum dolor sit amet consectetur adipisicing elit sit amet consectetur adipisicing.' />
                        </div>
                        <div className="col-md-5">
                            <div className="data-driven">
                                <div className="data-driven-heading">
                                    <h2><BsClipboardDataFill />  Data-Driven Insights</h2>
                                </div>
                                <div className="report-card-list">
                                    <ul>
                                        <li>
                                            <div className="report-card-list-icon">
                                                <MdFreeBreakfast />
                                            </div>
                                            <div className="report-card-list-title">
                                                <p>Breakfast</p>
                                                <span>09:00 AM</span>
                                            </div>
                                            <div className="report-card-list-kcal">
                                                <p><FaFireFlameCurved /> 280 kcal</p>
                                            </div>
                                        </li>
                                        <li>
                                            <div className="report-card-list-icon">
                                                <IoSunny />
                                            </div>
                                            <div className="report-card-list-title">
                                                <p>Lunch</p>
                                                <span>12:00 PM</span>
                                            </div>
                                            <div className="report-card-list-kcal">
                                                <p><FaFireFlameCurved />  390 kcal</p>
                                            </div>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="nutrition-tracking-content py-10">
                    <Swiper

                        modules={[Pagination, Autoplay]}
                        spaceBetween={40}
                        centeredSlides={true}
                        slidesPerView={"auto"}
                        loop={true}
                        grabCursor={true}
                        autoplay={{
                            delay: 3000,
                            disableOnInteraction: false,
                        }}
                        pagination={{ clickable: true }}
                        initialSlide={0}
                        className="nutritionSwiper"
                    >
                        {/* SLIDE 1 */}
                        <SwiperSlide style={{ width: "89%", maxWidth: "1100px" }}>
                            <div className="nutrition-tracking-card">
                                <div className="nutrition-tracking-card2-img">
                                    <Image src={Img2} alt="img" />
                                    <div className="nutrition-tracking-card2-img-text">
                                        <h2>Lorem, ipsum dolor sit amet consectetur adipisicing.</h2>
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>

                        {/* SLIDE 2 */}
                        <SwiperSlide style={{ width: "89%", maxWidth: "1100px" }}>
                            <div className="nutrition-tracking-card card-2 ">
                                <div className="nutrition-tracking-card-heading">
                                    <h2>Lorem ipsum dolor sit amet consectetur dolor sit amet.</h2>
                                </div>
                                <div className="row">
                                    <div className="col-md-4">
                                        <MashedPotatoCard />
                                        <div className="vigitable-img">
                                            <Image src={Img} alt="vigitable img" />
                                        </div>

                                    </div>
                                    <div className="col-md-4">
                                        <ReportCard />
                                    </div>
                                    <div className="col-md-4">
                                        <UserDetails />
                                        <div className="bar_chart">
                                            <NutritionBarChart />
                                        </div>
                                    </div>
                                    <div className="col-md-12">
                                        <p className='nutrition-tracking-card-footer'>
                                            Lorem, ipsum dolor sit amet consectetur adipisicing elit. Dicta eligendi ab odio soluta fuga iste velit. Voluptatem voluptates quisquam deserunt.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>

                        {/* SLIDE 3 */}
                        <SwiperSlide style={{ width: "89%", maxWidth: "1100px" }}>
                            <div className="nutrition-tracking-card">
                                <div className="nutrition-tracking-card2-img">
                                    <Image src={Img2} alt="img" />
                                    <div className="nutrition-tracking-card2-img-text">
                                        <h2>Lorem, ipsum dolor sit amet consectetur adipisicing.</h2>
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>
                    </Swiper>
                </div>

                {/* <div className="nutrition-tracking-content">
                    <div className="nutrition-tracking-card">
                        <div className="nutrition-tracking-card2-img">
                            <Image src={Img2} alt="img" />
                            <div className="nutrition-tracking-card2-img-text">
                                <h2>Lorem, ipsum dolor sit amet consectetur adipisicing.</h2>
                            </div>
                        </div>
                    </div>
                    <div className="nutrition-tracking-card card-2 ">
                        <div className="nutrition-tracking-card-heading">
                            <h2>Lorem ipsum dolor sit amet consectetur dolor sit amet.</h2>
                        </div>
                        <div className="row">
                            <div className="col-md-4">
                                <MashedPotatoCard />
                                <div className="vigitable-img">
                                    <Image src={Img} alt="vigitable img" />
                                </div>

                            </div>
                            <div className="col-md-4">
                                <ReportCard />
                            </div>
                            <div className="col-md-4">
                                <UserDetails />
                                <div className="bar_chart">
                                    <NutritionBarChart />
                                </div>
                            </div>
                            <div className="col-md-12">
                                <p className='nutrition-tracking-card-footer'>
                                    Lorem, ipsum dolor sit amet consectetur adipisicing elit. Dicta eligendi ab odio soluta fuga iste velit. Voluptatem voluptates quisquam deserunt.
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="nutrition-tracking-card">
                        <div className="nutrition-tracking-card2-img">
                            <Image src={Img2} alt="img" />
                            <div className="nutrition-tracking-card2-img-text">
                                <h2>Lorem, ipsum dolor sit amet consectetur adipisicing.</h2>
                            </div>
                        </div>
                    </div>
                </div> */}
            </section >
        </>
    )
}

export default NutritionTracking