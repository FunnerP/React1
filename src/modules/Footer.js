import '../modules/style.css'
import a from '../img/footer/i1.png'
import b from '../img/footer/i1.png'
import c from '../img/footer/i1.png'
import d from '../img/footer/i1.png'
import e from '../img/footer/i1.png'
import spyral from '../img/spyral.png'
import swipe from '../img/footer/swipe2.png'


function Footer() {
  return (
    <div className="App">
      <footer>
        <div className="first">
            <div className="a">
                <h1>In social media</h1>
                <button>Go to Instagram</button>
            </div>
            <div className="b">
                <a href="">◁</a>
                <div>
                    <img src={a} alt=""></img>
                    <img src={b} alt=""></img>
                    <img src={c} alt=""></img>
                    <img src={d} alt=""></img>
                    <img src={e} alt=""></img>
                </div>
                <a href="">▷</a>
            </div>
        </div>
        <div className="second">
            <div className="spyral">
                <img src={spyral} width="370" alt=""></img>
            </div>
            <div className="main">
                <div className="a">
                    <img src={swipe} width="111" alt=""></img>
                    <div>
                        <h2>Moscow, Russia</h2>
                        <h2>hello.craftengine@gmail.com</h2>
                        <p>Made with ❤️ by Craftengine</p>
                    </div>
                    <p>© Swipe. All rights reserved. Powered by webflow</p>
                </div>
                <div className="b">
                    <div>
                        <a href="">About</a><a href="">Features</a><a href="">Pricing</a><a href="">Team</a>
                    </div>
                    <div>
                        <a href="">FAQ</a><a href="">Feedback</a><a href="">Blog</a><a href="">Contact</a>
                    </div>
                    <div>
                        <a href="">Twitter</a><a href="">Facebook</a><a href="">Instagram</a><a href="">Licensing</a>
                    </div>
                </div>
            </div>
        </div>
    </footer>
    </div>
  );
}

export default Footer;