import headerLogo from "./../assets/images/alireza5.png";

function Header() {
    return (
        <header className="header">
            <img
                src={headerLogo}
                alt="header logo"
            />
            <h1>Quiz react app</h1>
        </header>
    );
}

export default Header;
