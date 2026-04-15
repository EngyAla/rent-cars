import React from 'react'
import { FaFacebookF } from 'react-icons/fa';
import { FaTiktok } from 'react-icons/fa6';
import { FaInstagram } from 'react-icons/fa';
import { FaPhoneAlt } from 'react-icons/fa';
import { MdEmail } from 'react-icons/md';
import { HiHome } from 'react-icons/hi2';
import { RiGeminiFill } from 'react-icons/ri';
import { useTranslation } from 'react-i18next';

const Footer = () => {
    const { t } = useTranslation();
    return (
        <div>
            <footer className="text-center text-lg-start bg-body-tertiary text-muted mt-5 footer">
            <section className="d-flex justify-content-center justify-content-lg-between p-4 border-bottom">
                <div className="me-5 d-none d-lg-block">
                <span>{t("footer.social_text")}</span>
                </div>
                <div>
                    <a href="" className="me-4 text-reset">
                        <FaFacebookF fontSize={22} />
                    </a>
                    <a href="" className="me-4 text-reset">
                        <FaTiktok fontSize={22} />
                    </a>
                    <a href="" className="me-4 text-reset">
                        <FaInstagram fontSize={22} />
                    </a>
                </div>
            </section>

            <section className="">
                <div className="container text-center text-md-start mt-5">
                <div className="row mt-3">
                    <div className="col-md-3 col-lg-4 col-xl-3 mx-auto mb-4">
                    <h4 className="text-uppercase fw-bold mb-4">
                        <RiGeminiFill /> &nbsp; مكتب الجنايحي &nbsp; <RiGeminiFill /> 
                    </h4>
                    <p>
                        {t("footer.about_text")}
                    </p>
                    </div>

                    <div className="col-md-3 col-lg-2 col-xl-2 mx-auto mb-4">
                    <h6 className="text-uppercase fw-bold mb-4">
                        {t("footer.links_title")}
                    </h6>
                    <p>
                        <a href="#!" className="text-reset">{t("footer.links.pricing")}</a>
                    </p>
                    <p>
                        <a href="#!" className="text-reset">{t("footer.links.settings")}</a>
                    </p>
                    <p>
                        <a href="#!" className="text-reset">{t("footer.links.help")}</a>
                    </p>
                    </div>

                    <div className="col-md-4 col-lg-3 col-xl-3 mx-auto mb-md-0 mb-4">
                    <h6 className="text-uppercase fw-bold mb-4">{t("footer.contact_title")}</h6>
                    <p><HiHome fontSize={22} /> &nbsp; {t("footer.contact.address")}</p>
                    <p><MdEmail fontSize={22} />  &nbsp; {t("footer.contact.email")}</p>
                    <p><FaPhoneAlt fontSize={22} /> &nbsp; {t("footer.contact.phone")}</p>
                    </div>
                </div>
                </div>
            </section>

            <div className="text-center p-4" style={{backgroundColor:' rgba(0, 0, 0, 0.05)'}}>
                {t("footer.copyright")}:
                <a className="text-reset fw-bold" href="https://mdbootstrap.com/">مكتب الجنايحي لتأجير السيارات</a>
            </div>
            </footer>
        </div>
    )
}

export default Footer;