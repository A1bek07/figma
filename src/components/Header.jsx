import logo from "../image/logo.svg";

const Header = () => {
  return (
    <div>
      <header id="header">
        <div className="container">
          <div className="headear">
            <div className="header-logo">
              <img src={logo} alt="" />
            </div>
            <div className="header-nav">
              <a href="">Home</a>
              <a href="">About</a>
              <a href="">Services</a>
              <a href="">Blog</a>
              <a href="">Contact</a>
            </div>
            <div className="headerbtn">
              <button>Sign In</button>
            </div>
          </div>
        </div>
      </header>
    </div>
  );
};

export default Header;
