import { FaTelegram } from "react-icons/fa6";
import { FaInstagram } from "react-icons/fa6";
import { SiGithub } from "react-icons/si";

function Footer() {
    return (
        <footer className="footer">
            <p className="footer_copyright">
                &copy; 2025 Copyright by <span>Alireza Hamidi</span>
            </p>
            <p className="footer_social">
                <a
                    href="https://t.me/alireza_arh12"
                    target="_blank"
                >
                    <FaTelegram />
                </a>
                <a href="">
                    <FaInstagram />
                </a>
                <a href="">
                    <SiGithub />
                </a>
            </p>
        </footer>
    );
}

export default Footer;
