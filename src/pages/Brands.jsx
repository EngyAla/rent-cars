import React from 'react'
import MG from '../assets/mg.png'
import Honda from '../assets/honda.png'
import Nissan from '../assets/Nissan2.png'
import Kia from '../assets/Kia2.png'
import Changan from '../assets/Changan.png'
import { useTranslation } from 'react-i18next'
// eslint-disable-next-line no-unused-vars
import {motion} from 'framer-motion';
import {fadeIn} from '../variants'





const Brands = () => {
    const { t, i18n } = useTranslation();
    return (
        <motion.div
        variants={fadeIn('up', 0.1)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        
        className='container brands' id='brands'>
            <h2>{t("brands")}</h2>
            <div className="carousel">
                <div aria-hidden className={i18n.language === "en" ? "brand_cards" : "rotated_brand_cards"}>
                    <div className="brand_card ">
                        <img src={MG} alt="" width={100}/>
                        <p>MG5 {t("brand2025")}</p>
                    </div>
                    <div className="brand_card ">
                        <img src={Honda} alt="" width={100}/>
                        <p>Honda {t("brand2023")}</p>
                    </div>
                    <div className="brand_card ">
                        <img src={Nissan} alt="" width={100}/>
                        <p>Nissan {t("brand2018")}</p>
                    </div>
                    <div className="brand_card ">
                        <img src={Kia} alt="" width={160}/>
                        <p>KIA Sorento {t("brand2019")}</p>
                    </div>
                    <div className="brand_card ">
                        <img src={Changan} alt="" width={100}/>
                        <p className='mt-2'>Changan Eado Plus {t("brand2024")}</p>
                    </div>
                </div>
                <div  className={i18n.language === "en" ? "brand_cards" : "rotated_brand_cards"}>
                    <div className="brand_card ">
                        <img src={MG} alt="" width={100}/>
                        <p>MG5 {t("brand2025")}</p>
                    </div>
                    <div className="brand_card ">
                        <img src={Honda} alt="" width={100}/>
                        <p>Honda {t("brand2023")}</p>
                    </div>
                    <div className="brand_card ">
                        <img src={Nissan} alt="" width={100}/>
                        <p>Nissan {t("brand2018")}</p>
                    </div>
                    <div className="brand_card ">
                        <img src={Kia} alt="" width={160}/>
                        <p>KIA Sorento {t("brand2019")}</p>
                    </div>
                    <div className="brand_card ">
                        <img src={Changan} alt="" width={100}/>
                        <p className='mt-2'>Changan Eado Plus {t("brand2024")}</p>
                    </div>
                </div>
            </div>
        </motion.div>
    )
}

export default Brands;