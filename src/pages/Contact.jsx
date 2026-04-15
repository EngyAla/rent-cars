import React from 'react'
import { FaPhoneAlt } from 'react-icons/fa';
import { MdEmail } from 'react-icons/md';
import { BsSend } from 'react-icons/bs';
import { FaLocationDot } from 'react-icons/fa6';
// eslint-disable-next-line no-unused-vars
import {motion} from 'framer-motion';
import {fadeIn} from '../variants'
import { useTranslation } from 'react-i18next';

const Contact = () => {
    const {t} = useTranslation();

    return (
        <motion.div
        variants={fadeIn('up', 0.1)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className='container contact'id='contact'>
            <div className="row">
                <div className="caontact_title col-sm-12 col-md-6 col-lg-6">
                    <p>{t("contact.subtitle")}</p>
                    <h2>{t("contact.title")}</h2>
                    <div className="contact_title_icons mt-5">
                        <div className="contact_title_icon">
                            <MdEmail style={{fontSize: "24px", color: "rgb(54, 54, 230)"}}/>
                            <p>{t("contact.info.email")}</p>
                        </div>
                        <div className="contact_title_icon">
                            <FaPhoneAlt style={{fontSize: "22px", color: "rgb(54, 54, 230)"}}/>
                            <p>{t("contact.info.phone")}</p>
                        </div>
                        <div className="contact_title_icon">
                            <FaLocationDot style={{fontSize: "22px", color: "rgb(54, 54, 230)"}}/>
                            <p>{t("contact.info.address")}</p>
                        </div>
                    </div>
                </div>
                <div className="contact_form col-sm-12 col-md-6 col-lg-6">
                        <div className="mb-3">
                            <label htmlFor="exampleFormControlInput1" className="form-label">{t("contact.form.name_label")}</label>
                            <input type="email" className="form-control" id="exampleFormControlInput1" placeholder={t("contact.form.name_placeholder")} />
                        </div>
                        <div className="mb-3">
                            <label htmlFor="exampleFormControlInput1" className="form-label">{t("contact.form.email_label")}</label>
                            <input type="email" className="form-control" id="exampleFormControlInput1" placeholder={t("contact.form.email_placeholder")} />
                        </div>
                        <div className="mb-3">
                            <label htmlFor="exampleFormControlTextarea1" className="form-label">{t("contact.form.message_label")}</label>
                            <textarea className="form-control" id="exampleFormControlTextarea1" rows="3" placeholder={t("contact.form.message_placeholder")}></textarea>
                        </div>
                        <button type="button" className="btn btn-primary contact_btn"
                        onClick={() =>{console.log("object")}}
                        >{t("contact.form.button")} <BsSend /></button>
                    </div>
                </div>
        </motion.div>
    )
}

export default Contact;