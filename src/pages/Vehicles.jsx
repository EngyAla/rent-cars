import React from 'react'
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import car1 from '../assets/car11.png'
import car2 from '../assets/car22.png'
import car3 from '../assets/car33.png'
import car4 from '../assets/car44.png'
import car5 from '../assets/car55.png'
import { BsSpeedometer } from 'react-icons/bs';
import { GiAutoRepair } from 'react-icons/gi';
import { GiOilPump } from 'react-icons/gi';
import { useTranslation } from 'react-i18next';
// eslint-disable-next-line no-unused-vars
import {motion} from 'framer-motion';
import {fadeIn} from '../variants'




const Vehicles = () => {
    const { t } = useTranslation();
    const vehiclesData = t("top_cars.cars", { returnObjects: true });

    // var settings = {
    // dots: true,
    // infinite: false,
    // speed: 500,
    // slidesToShow: 4,
    // slidesToScroll: 4,
    // initialSlide: 0,
    // responsive: [
    //     {
    //         breakpoint: 1024,
    //         settings: {
    //         slidesToShow: 3,
    //         slidesToScroll: 3,
    //         infinite: true,
    //         dots: true
    //         }
    //     },
    //     {
    //         breakpoint: 768,
    //         settings: {
    //         slidesToShow: 2,
    //         slidesToScroll: 2,
    //         initialSlide: 2
    //         }
    //     },
    //     {
    //         breakpoint: 480,
    //         settings: {
    //         slidesToShow: 1,
    //         slidesToScroll: 1
    //         }
    //     }
    //     ]
    // };
    return (
        <div className='vehicles_container'>
        <h2>{t("top_cars.title")}</h2>
        <motion.div 
        variants={fadeIn("up", .3)}
        initial="hidden"
        whileInView={"show"}
        viewport={{once: true, amount: .1}}
        className="slider-container container vehicles" id='cars'>
            {/* <Slider {...settings} className='cars_slider'> */}
            <div className="vehicles_wrap">
                <div>
                    <div className="card" style={{width: "18rem"}}>
                        <img src={car5} className="card-img-top" alt="..." height={250} />
                        <div className="card-body">
                            <div className='card_model'>{vehiclesData[0].model}</div>
                            <h5 className="card-title card_title">{vehiclesData[0].name}</h5>
                            <span className="card-text">{vehiclesData[0].price}</span><small>{vehiclesData[0].unit}</small>
                            <hr />
                            <div className="card_icons d-flex">
                                <div className="card_icon">
                                    <p><BsSpeedometer /> {vehiclesData[0].details.speed}</p>
                                </div>
                                <div className="card_icon">
                                    <p><GiAutoRepair /> {vehiclesData[0].details.gear}</p>
                                </div>
                                <div className="card_icon">
                                    <p><GiOilPump /> {vehiclesData[0].details.fuel}</p>
                                </div>
                            </div>
                            <a href="#" className="btn  w-100">{t("top_cars.button")}</a>
                        </div>
                    </div>
                </div>
                <div>
                    <div className="card" style={{width: "18rem"}}>
                        <img src={car2} className="card-img-top" alt="..." height={250} />
                        <div className="card-body">
                            <div className='card_model'>{vehiclesData[1].model}</div>
                            <h5 className="card-title card_title">{vehiclesData[1].name}</h5>
                            <span className="card-text">{vehiclesData[1].price}</span><small>{vehiclesData[1].unit}</small>
                            <hr />
                            <div className="card_icons d-flex">
                                <div className="card_icon">
                                    <p><BsSpeedometer /> {vehiclesData[1].details.speed}</p>
                                </div>
                                <div className="card_icon">
                                    <p><GiAutoRepair /> {vehiclesData[1].details.gear}</p>
                                </div>
                                <div className="card_icon">
                                    <p><GiOilPump /> {vehiclesData[1].details.fuel}</p>
                                </div>
                            </div>
                            <a href="#" className="btn  w-100">{t("top_cars.button")}</a>
                        </div>
                    </div>
                </div>
                <div>
                    <div className="card" style={{width: "18rem"}}>
                        <img src={car3} className="card-img-top" alt="..." height={250} />
                        <div className="card-body">
                            <div className='card_model'>{vehiclesData[2].model}</div>
                            <h5 className="card-title card_title">{vehiclesData[2].name}</h5>
                            <span className="card-text">{vehiclesData[2].price}</span><small>{vehiclesData[2].unit}</small>
                            <hr />
                            <div className="card_icons d-flex">
                                <div className="card_icon">
                                    <p><BsSpeedometer /> {vehiclesData[2].details.speed}</p>
                                </div>
                                <div className="card_icon">
                                    <p><GiAutoRepair /> {vehiclesData[2].details.gear}</p>
                                </div>
                                <div className="card_icon">
                                    <p><GiOilPump /> {vehiclesData[2].details.fuel}</p>
                                </div>
                            </div>
                            <a href="#" className="btn  w-100">{t("top_cars.button")}</a>
                        </div>
                    </div>
                </div>
                <div>
                    <div className="card" style={{width: "18rem"}}>
                        <img src={car4} className="card-img-top" alt="..." height={250} />
                        <div className="card-body">
                            <div className='card_model'>{vehiclesData[3].model}</div>
                            <h5 className="card-title card_title">{vehiclesData[3].name}</h5>
                            <span className="card-text">{vehiclesData[3].price}</span><small>{vehiclesData[3].unit}</small>
                            <hr />
                            <div className="card_icons d-flex">
                                <div className="card_icon">
                                    <p><BsSpeedometer /> {vehiclesData[3].details.speed}</p>
                                </div>
                                <div className="card_icon">
                                    <p><GiAutoRepair /> {vehiclesData[3].details.gear}</p>
                                </div>
                                <div className="card_icon">
                                    <p><GiOilPump /> {vehiclesData[3].details.fuel}</p>
                                </div>
                            </div>
                            <a href="#" className="btn  w-100">{t("top_cars.button")}</a>
                        </div>
                    </div>
                </div>
                <div>
                    <div className="card" style={{width: "18rem"}}>
                        <img src={car1} className="card-img-top" alt="..." height={250} />
                        <div className="card-body">
                            <div className='card_model'>{vehiclesData[4].model}</div>
                            <h5 className="card-title card_title">{vehiclesData[4].name}</h5>
                            <span className="card-text">{vehiclesData[4].price}</span><small>{vehiclesData[4].unit}</small>
                            <hr />
                            <div className="card_icons d-flex">
                                <div className="card_icon">
                                    <p><BsSpeedometer /> {vehiclesData[4].details.speed}</p>
                                </div>
                                <div className="card_icon">
                                    <p><GiAutoRepair /> {vehiclesData[4].details.gear}</p>
                                </div>
                                <div className="card_icon">
                                    <p><GiOilPump /> {vehiclesData[4].details.fuel}</p>
                                </div>
                            </div>
                            <a href="#" className="btn  w-100">{t("top_cars.button")}</a>
                        </div>
                    </div>
                </div>
            </div>
            {/* </Slider> */}
        </motion.div>
        </div>
    );
}

export default Vehicles;