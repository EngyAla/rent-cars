import React from 'react'
import { FaKey } from 'react-icons/fa';
import { FaCalendarAlt } from 'react-icons/fa';
import { FaCarOn } from 'react-icons/fa6';
import Up_arrow from '../assets/arrow_up.png'
import Down_arrow from '../assets/arrow_down.png'
import { useTranslation } from 'react-i18next';
// eslint-disable-next-line no-unused-vars
import {motion} from 'framer-motion';
import {fadeIn} from '../variants'


const HowItWorks = () => {
    const { t, i18n } = useTranslation();
    return (
        <div className='container HIW'>
            <motion.h2
                variants={fadeIn('up', 0.1)}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.2 }}
            >{t("how_it_works.title")}</motion.h2>
            <div className="steps row">
                <motion.div
                variants={fadeIn('up', 0.1)}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.2 }}
                
                className="step col-sm-12 col-md-6 col-lg-2">
                    <div className="step1_icon">
                        <FaCarOn />
                    </div>
                    <h6>{t("how_it_works.steps.step1.title")}</h6>
                    <p>{t("how_it_works.steps.step1.text")}</p>
                </motion.div>
                <motion.img
                variants={fadeIn('up', 0.3)}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.2 }}
                src={Up_arrow} alt="" className={`${i18n.language === "ar" ? "Up_arrow_ar" : ""} col-sm-12 col-md-6 col-lg-2 d-none d-lg-block`} />
                <motion.div
                variants={fadeIn('up', 0.5)}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.2 }}
                
                className="step  col-sm-12 col-md-6 col-lg-2">
                    <div className="step2_icon">
                        <FaCalendarAlt />
                    </div>
                    <h6>{t("how_it_works.steps.step2.title")}</h6>
                    <p>{t("how_it_works.steps.step2.text")}</p>
                </motion.div>
                <motion.img
                variants={fadeIn('up', 0.7)}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.2 }}
                src={Down_arrow} alt="" className={`${i18n.language === "ar" ? "Down_arrow_ar" : ""} col-sm-12 col-md-6 col-lg-2 d-none d-lg-block`}/>
                
                <motion.div
                variants={fadeIn('up', 0.9)}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.2 }}

                className="step  col-sm-12 col-md-6 col-lg-2">
                    <div className="step1_icon">
                        <FaKey />
                    </div>
                    <h6>{t("how_it_works.steps.step3.title")}</h6>
                    <p>{t("how_it_works.steps.step3.text")}</p>
                </motion.div>
            </div>
        </div>
    )
}

export default HowItWorks