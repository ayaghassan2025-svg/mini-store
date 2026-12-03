import './Footer.css';
import { FooterBrand } from './FooterBrand.jsx';
import { FooterLinks} from "./FooterLinks.jsx";
import { FooterContact } from "./FooterContact.jsx";
import {FooterBottom} from './FooterBottom.jsx'


export  function Footer(){
    return(
        <footer className='site-footer'>
         <div className='site-footer-top'>
        <FooterBrand />
         <FooterLinks />
         <FooterContact /> 
        </div>
        <FooterBottom />
     </footer>
    );
}