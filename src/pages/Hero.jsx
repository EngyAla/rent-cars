import React from 'react'
import hero_car from '../assets/hero_image.png'
import rotated_hero_car from '../assets/rotated_hero_image.png'

import { HiMiniArrowTrendingUp } from 'react-icons/hi2';
import { BiSolidPhoneCall } from 'react-icons/bi';
import { BsChatDotsFill } from 'react-icons/bs';
import { useTranslation } from 'react-i18next';
// eslint-disable-next-line no-unused-vars
import {motion} from 'framer-motion';
import {fadeIn} from '../variants'

const Hero = () => {
    const { t, i18n } = useTranslation();
    // console.log(i18n.language)
    return (
        <div className='container hero' id='home'>
            <div className='container hero_cotent row'>
                <motion.div
                variants={fadeIn("up", .3)}
                initial="hidden"
                whileInView={"show"}
                viewport={{once: true, amount: .7}}

                className="hero_title col-sm-12 col-md-6 col-lg-5">
                    <h2>{t("hero_title.heading")}</h2>
                    <div></div>
                    <p>{t("hero_title.paragraph")}</p>
                    <button type="button" className="btn btn-primary">{t("hero_title.rent_button")} <HiMiniArrowTrendingUp /></button>
                    <button type="button" className="btn btn-outline-primary mx-3" onClick={() => window.open("https://wa.me/96892463158", "_blank")} >{t("hero_title.call_button")} &nbsp; <BsChatDotsFill /></button>
                </motion.div>
                {
                    i18n.language === "en" ?
                    <motion.div
                    variants={fadeIn("up", .3)}
                    initial="hidden"
                    whileInView={"show"}
                    viewport={{once: true, amount: .7}}

                    className="her_image col-sm-12 col-md-7 d-none d-xl-block">
                        <img src={hero_car} alt="" width={750} />
                    </motion.div>
                    :
                    <motion.div
                    variants={fadeIn("up", .3)}
                    initial="hidden"
                    whileInView={"show"}
                    viewport={{once: true, amount: .7}}
                    
                    className="rotated_her_image col-sm-12 col-md-7 d-none d-xl-block">
                        <img src={rotated_hero_car} alt="" width={750} />
                    </motion.div>
                }
            </div>
        </div>
    )
}

export default Hero;