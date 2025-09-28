import "../modules/style.css"
import swipe from '../img/swipe.png'
import webflow from '../img/webflow.png'
import triangle from '../img/one/triangle.png'


function One() {
  return (
    <div className="App">
      <div className="top">
            <img src={swipe} alt=""></img>
            <img src={webflow} alt=""></img>
            <img src={swipe} alt=""></img>
            <img src={webflow} alt=""></img>
        </div>
    <section className="one">
        <div className="triangle">
            <img src={triangle} alt=""></img>
        </div>
        <div className="first">
            <div>
                <p>since 2019</p>
                <h1>In numbers</h1>
            </div>
        </div>
        <div className="second">
            <div className="table">
               <div>
                 <h2>Happy clients</h2>
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut fringilla interdum aliquet.</p>
               </div>
               <h1>1000+</h1>
            </div>
            <div className="table">
                <div>
                    <h2>Products created</h2>
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut fringilla interdum aliquet.</p>
                </div>
                <h1>20+</h1>
            </div>
            <div className="table">
                <div>
                    <h2>Investments received</h2>
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut fringilla interdum aliquet.</p>
                </div>
                <h1>$5M+</h1>
            </div>
        </div>
    </section>
    </div>
  );
}

export default One;