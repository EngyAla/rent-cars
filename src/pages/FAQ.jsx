import React from 'react'
import { useTranslation } from 'react-i18next'
// eslint-disable-next-line no-unused-vars
import {motion} from 'framer-motion';
import {fadeIn} from '../variants'

const FAQ = () => {
    const { t } = useTranslation();
    const faqData = t("faq.questions", { returnObjects: true });
    return (
        <motion.div
        variants={fadeIn("up", .1)}
        initial="hidden"
        whileInView={"show"}
        viewport={{once: true, amount: .7}}
        
        className='container FAQ'>
            <h2 className='faq_title'>{t("faq.title")}</h2>
            <div className="accordion px-5" id="accordionPanelsStayOpenExample">
                <div className="accordion-item">
                    <h2 className="accordion-header">
                    <button className="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#panelsStayOpen-collapseOne" aria-expanded="true" aria-controls="panelsStayOpen-collapseOne">
                        {faqData[0].q}
                    </button>
                    </h2>
                    <div id="panelsStayOpen-collapseOne" className="accordion-collapse collapse show">
                    <div className="accordion-body">
                        {faqData[0].a}
                    </div>
                    </div>
                </div>
                <div className="accordion-item">
                    <h2 className="accordion-header">
                    <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#panelsStayOpen-collapseTwo" aria-expanded="false" aria-controls="panelsStayOpen-collapseTwo">
                        {faqData[1].q}
                    </button>
                    </h2>
                    <div id="panelsStayOpen-collapseTwo" className="accordion-collapse collapse">
                    <div className="accordion-body">
                        {faqData[1].a}
                    </div>
                    </div>
                </div>
                <div className="accordion-item">
                    <h2 className="">
                    <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#panelsStayOpen-collapseThree" aria-expanded="false" aria-controls="panelsStayOpen-collapseThree">
                        {faqData[2].q}
                    </button>
                    </h2>
                    <div id="panelsStayOpen-collapseThree" className="accordion-collapse collapse">
                    <div className="accordion-body">
                        {faqData[2].a}
                    </div>
                    </div>
                </div>
                </div>
        </motion.div>
    )
}

export default FAQ