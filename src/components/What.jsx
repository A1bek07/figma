import img from "../image/about3 1.svg";

const What = () => {
  return (
    <div>
      <what id="what">
        <div className="container">
          <div className="what">
            <div className="whattext">
              <h1>What our clients say about our awesome solutions</h1>
              <p>
                To take a trivial example, which of us ever undertakes laborious
                physical exercise, except to obtain some advantage from it who
                do not know.
              </p>
              <p>
                Lorem ipsum is placeholder previewing layouts and visual
                mockups.
              </p>
              <p>
                Lorem ipsum is placeholder text commonly used in the graphic,
                print, and publishing industries for previewing layouts and
                visual mockups.
              </p>
            </div>
            <div className="whatimg">
              <img src={img} alt="" />
            </div>
            <div className="top"></div>
          </div>
        </div>
      </what>
    </div>
  );
};

export default What;
