import spyral from "../img/spyral.png"
import swipe from "../img/swipe.png"
import "../modules/style.css"

function Header() {
  return (
    <div className="App">
      <header>
        <div className="spyral">
            <img src={spyral} alt="" width="700"></img>
        </div>
        <nav>
            <img src={swipe} alt=""></img>
            <div>
                <a href="">About</a>
                <a href="">Features</a>
                <a href="">Pricing</a>
                <a href="">Team</a>
                <a href="">FAQ</a>
                <a href="">Feedback</a>
                <a href="">Blog</a>
                <a href="">Contact</a>
            </div>
            <button>
                <p>Buy now</p>
            </button>
        </nav>
        <div className="first">
            <h1>Accessible way to start your business</h1>
            <h2>Simple. Customizable. Stylish.</h2>
            <button>Get demo for free</button>
        </div>
        <div className="second">
            <a>🟥 watch full video</a>
            <div>
                <a href=""></a>
            </div>
        </div>
    </header>
    </div>
  );
}

export default Header;
