import React from 'react'
import { BsThreeDots } from "react-icons/bs";
import { IoSunny } from "react-icons/io5";
import { MdFreeBreakfast } from "react-icons/md";
import { MdDinnerDining } from "react-icons/md";
import { FaFireFlameCurved } from "react-icons/fa6";

const ReportCard = () => {
    return (
        <>
            <div className="report-card">
                <div className="report-card-header">
                    <p>Today Report</p>
                    <BsThreeDots />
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
                        <li>
                            <div className="report-card-list-icon">
                                <MdDinnerDining />
                            </div>
                            <div className="report-card-list-title">
                                <p>Dinner</p>
                                <span>09:00 PM</span>
                            </div>
                            <div className="report-card-list-kcal">
                                <p><FaFireFlameCurved />  420 kcal</p>
                            </div>
                        </li>
                    </ul>
                </div>
            </div>
        </>
    )
}

export default ReportCard