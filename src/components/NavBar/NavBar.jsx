import React from 'react'
import { useTranslation } from 'react-i18next';
import { BsGlobe2 } from 'react-icons/bs';
import { RiMenu5Fill } from 'react-icons/ri';


const NavBar = () => {
    const { t, i18n } = useTranslation();

    const toggleLanguage = () => {
    document.documentElement.classList.add("fade");
    const newLang = i18n.language === "ar" ? "en" : "ar";
    setTimeout(() =>{
        i18n.changeLanguage(newLang);
        document.dir = newLang === "ar" ? "rtl" : "ltr";
        document.documentElement.classList.remove("fade");
    }, 200)
    };

    return (
        <nav className="navbar navbar-expand-lg nav_parent">
            <div className="container">
                <a className="navbar-brand navbar_logo" href="#">
                    <p>مكتب الجنايحي لتأجير السيارات</p>
                    <h4>RENT A CAR</h4>
                </a>
                <button className="navbar-toggler nav_toggle_btn" type="button" data-bs-toggle="offcanvas" data-bs-target="#offcanvasNavbar" aria-controls="offcanvasNavbar" aria-label="Toggle navigation">
                <RiMenu5Fill />
                {/* <span className="navbar-toggler-icon"></span> */}
                </button>
                <div className="offcanvas offcanvas-end" tabIndex="-1" id="offcanvasNavbar" aria-labelledby="offcanvasNavbarLabel">
                <div className="offcanvas-header offcanvas_header">
                    <p>مكتب الجنايحي لتأجير السيارات</p>
                    <h5 className="offcanvas-title" id="offcanvasNavbarLabel">RENT A CAR</h5>
                    <button type="button" className="btn-close" data-bs-dismiss="offcanvas" aria-label="Close"></button>
                </div>
                <div className="offcanvas-body navbar_content">
                    <ul className="navbar-nav justify-content-center flex-grow-1 pe-3">
                    <li className="nav-item nav_item">
                        <a className="nav-link" aria-current="page" href="#home">{t("Home")}
                        <div></div>
                        </a>
                    </li>
                    <li className="nav-item nav_item">
                        <a className="nav-link" aria-current="page" href="#brands">{t("Brands")}
                        <div></div>
                        </a>
                    </li>
                    <li className="nav-item nav_item">
                        <a className="nav-link" href="#cars">{t("Cars")}
                        <div></div>
                        </a>
                    </li>
                    <li className="nav-item nav_item">
                        <a className="nav-link" href="#services">{t("Services")}
                        <div></div>
                        </a>
                    </li>
                    <li className="nav-item nav_item">
                        <a className="nav-link" href="#contact">{t("Contact")}
                        <div></div>
                        </a>
                    </li>
                    </ul>
                    <button type="button" onClick={toggleLanguage} className="btn btn-outline-primary me-3 nav_lang_btn"><BsGlobe2 /> &nbsp;{i18n.language === "ar" ? "العربية" : "English"}</button>
                    <button type="button" className="btn btn-primary  nav_contact_btn me-3">{t("Contact Us")}</button>
                </div>
                </div>
            </div>
            
        </nav>
    )
}

export default NavBar;