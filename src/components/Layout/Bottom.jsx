export default function Bottom() {
    return (
        <footer className="footer flex flex-col lg:flex-row justify-start gap-10 items-center px-10 md:px-40 lg:px-[5%] py-12 bg-[var(--bgColor)]">
            <div className="footer-logo-inner">
                <img src="/assets/shared/desktop/logo-white-text.svg" className="header_logo"/>
            </div>

            <div className="footer-links flex flex-col md:flex-row gap-5 lg:mb-0 lg:mt-0 mb-20 md:mt-7 mt-10">
                <a href="/" className="footer_link font-[700] text-[17px] text-[var(--linkColor)] hover:text-white">HOME</a>
                <a href="/aboutus" className="footer_link font-[700] text-[17px] text-[var(--linkColor)] hover:text-white">ABOUT US</a>
                <a href="/subscribe" className="footer_link font-[700] text-[17px] text-[var(--linkColor)] hover:text-white">CREATE YOUR PLAN</a>
            </div>

            <div className="footer-socials flex flex-row gap-5 md:ml-auto">
                <a href="#" className="footer_social font-[700] text-[17px] text-[var(--linkColor)]"><img src="/assets/shared/desktop/icon-facebook.svg"/></a>
                <a href="#" className="footer_social font-[700] text-[17px] text-[var(--linkColor)]"><img src="/assets/shared/desktop/icon-instagram.svg"/></a>
                <a href="#" className="footer_social font-[700] text-[17px] text-[var(--linkColor)]"><img src="/assets/shared/desktop/icon-twitter.svg"/></a>
            </div>
        </footer>
    )
}
