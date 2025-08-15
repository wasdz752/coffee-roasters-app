import { useContext } from "react";
import GlobalContext from "../../contexts/GlobalContext";
import ViewWeekIcon from '@mui/icons-material/ViewWeek';

function Header() {
    const { screenSize, isMenu, setIsMenu } = useContext(GlobalContext);

    return (
        <nav className="navBar relative lg:px-20 lg:py-10 px-7 py-8 flex flex-row justify-between items-center mb-5 md:mb-0">
            <div className="header-logo-inner w-auto h-auto">
                <img src="/assets/shared/desktop/logo.svg" className="header_logo md:w-auto w-[170px]"/>
            </div>

            {screenSize === "mobile" ? 
                <button className="menu-button" onClick={() => {setIsMenu(!isMenu)}}><ViewWeekIcon /></button>
            : (
                <div className="header-links flex flex-row gap-5">
                    <a href="/" className="header_link font-[700] text-[15px] text-[var(--linkColor)] hover:text-black">HOME</a>
                    <a href="/aboutus" className="header_link font-[700] text-[15px] text-[var(--linkColor)] hover:text-black">ABOUT US</a>
                    <a href="/subscribe" className="header_link font-[700] text-[15px] text-[var(--linkColor)] hover:text-black">CREATE YOUR PLAN</a>
                </div>
            )}

            { isMenu && screenSize === "mobile" ? (
                <div className="menu-container absolute top-20 left-0 right-0 pt-10 flex flex-col justify-between items-center bg-[var(--bgColor)] z-50">
                    <div className="menu-inner flex flex-col gap-7 mb-20">
                        <a href="/" className="header_link font-[700] text-[25px] text-[var(--linkColor)] text-[var(--titleColor)] hover:text-[var(--darkCyan)]"><h2>Home</h2></a>
                        <a href="/aboutus" className="header_link font-[700] text-[25px] text-[var(--linkColor)] text-[var(--titleColor)] hover:text-[var(--darkCyan)]"><h2>About us</h2></a>
                        <a href="/subscribe" className="header_link font-[700] text-[25px] text-[var(--linkColor)] text-[var(--titleColor)] hover:text-[var(--darkCyan)]"><h2>Create your plan</h2></a>
                    </div>

                    <div className="menu-bottom text-transparent bg-gray-600 w-full h-[70px] rounded-b-[var(--radius)]">f</div>
                </div>
            ) : null}
        </nav>
    )
}

export default Header;