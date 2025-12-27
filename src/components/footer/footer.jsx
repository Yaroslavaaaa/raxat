import React from 'react';
import { useLanguage } from '../../context/languageContext';
import "./footer.css"
import facebook from "../../images/facebook.png"
import vk from "../../images/vk.png"
import instagram from "../../images/instagram.png"
import odnoklassniki from "../../images/odnoklassniki.png"
import youtube from "../../images/youtube.png"
import tiktok from "../../images/tiktok.png"
import linkedin from "../../images/linkedin.png"


const Footer = () => {
  const { t, language } = useLanguage();

    const links = [
          { href: "/products/assortiment", label: t('common.footer_our_addresses') },
          { href: "/products/novelties", label: t('common.footer_write_to_us') },
          { href: "/products/gifts", label:  t('common.footer_for_partners') },
          { href: "/products/catalog", label:  t('common.footer_career') },
          { href: "/products/nygifts", label: t('common.footer_brand_stores') }
    ];

    const socialMedias = [facebook, vk, instagram, odnoklassniki, youtube, tiktok, linkedin]
  

  return (
    <div className="footer">
        <div className='links'>
            {links.map((link) => (
                <a href="" className='footer_link'>{link.label}</a>
            ))}
        </div>
        <div className='subscribe'>
            <div>{t('common.subscribe_newsletter')}</div>
            <form action="">
                <input type="text" className="input-style" placeholder='example@gmail.com' />
                <button type='submit'>{t('common.subscribe')}</button>
            </form>
        </div>
        <div className='media'>
            <div>{t('common.social_media')}</div>
            <div className='media-icons'>
                {socialMedias.map((socialMedia) => (
                    <img src={socialMedia} alt="" className='media-icon' />
                ))}
            </div>
        </div>
    </div>
  );
};

export default Footer;