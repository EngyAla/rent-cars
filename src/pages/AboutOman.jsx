import React from 'react'
import road_image from '../assets/road_image.jpg'
import map_image from '../assets/map_image.png'
import { useTranslation } from 'react-i18next'
// eslint-disable-next-line no-unused-vars
import {motion} from 'framer-motion';
import {fadeIn} from '../variants'



const AboutOman = () => {
    const { t } = useTranslation()
    return (
        <div className='container'>
            <div className="row about_oman">
                <motion.div
                variants={fadeIn("up", .1)}
                initial="hidden"
                whileInView={"show"}
                viewport={{once: true, amount: .7}}
                
                className="map col-sm-12 col-md-6 col-lg-6">
                    <h2>{t("about_oman.title")}</h2>
                    <p>{t("about_oman.description")}</p>
                    <img src={map_image} alt="" className='img-fluid'/>
                </motion.div>
                <motion.div
                variants={fadeIn("up", .1)}
                initial="hidden"
                whileInView={"show"}
                viewport={{once: true, amount: .7}}

                className="road col-sm-12 col-md-6 col-lg-6">
                    <img src={road_image} alt=""  className='w-100' style={{ height: "700px", objectFit: "cover" }} />
                </motion.div>
            </div>
        </div>
    )
}

export default AboutOman