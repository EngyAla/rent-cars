import { useTranslation } from 'react-i18next';
import { FaCarSide } from "react-icons/fa";
import { FaCalendarAlt } from "react-icons/fa";
import { FaTruckPickup } from "react-icons/fa";
import { FaTools } from "react-icons/fa";
// eslint-disable-next-line no-unused-vars
import {motion} from 'framer-motion';
import {fadeIn} from '../variants'



const Services = () => {
    const { t } = useTranslation()
    return (
        <div className='container'>
            <motion.h2
            variants={fadeIn('up', 0.1)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className='services_title'>{t("services.title")}</motion.h2>
            <div className=' services row' id='services'>
                <motion.div
                variants={fadeIn('up', 0.1)}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.2 }}

                className="service col-sm-6 col-md-6 col-lg-3">
                    <div className="service_icon">
                        <FaCarSide />
                    </div>
                    <h6>{t("services.items.service1")}</h6>
                </motion.div>
                <motion.div
                variants={fadeIn('up', 0.3)}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.2 }}
                className="service col-sm-6 col-md-6 col-lg-3">
                    <div className="service_icon">
                        <FaCalendarAlt />
                    </div>
                    <h6>{t("services.items.service2")}</h6>
                </motion.div>
                <motion.div
                variants={fadeIn('up', 0.5)}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.2 }}
                className="service col-sm-6 col-md-6 col-lg-3">
                    <div className="service_icon">
                        <FaTruckPickup />
                    </div>
                    <h6>{t("services.items.service3")}</h6>
                </motion.div>
                <motion.div
                variants={fadeIn('up', 0.7)}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.2 }}
                className="service col-sm-6 col-md-6 col-lg-3">
                    <div className="service_icon">
                        <FaTools />
                    </div>
                    <h6>{t("services.items.service4")}</h6>
                </motion.div>
            </div>
        </div>
    )
}

export default Services