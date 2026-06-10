import img from "../image/9 1.svg";

const Arti = () => {
  return (
    <div>
      <arti id="arti">
        <div className="container">
          <div className="arti">
            <div className="artitext">
              <h1>Artificial intelligence & Syber security</h1>
              <p>
                Lorem ipsum is placeholder text commonly used in the graphic,
                print, and publishing industries for previewing layouts and
                visual mockups.
              </p>
              <div className="btn">
                <button>Get Started</button>
                <button>Watch Video</button>
              </div>
            </div>
            <div className="artiimg">
              <img src={img} alt="" />
            </div>
          </div>
        </div>
      </arti>
    </div>
  );
};

export default Arti;
