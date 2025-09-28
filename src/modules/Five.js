import '../modules/style.css'
import tablet from '../img/five/tablet.png'
import obruch from '../img/five/obruch.png'


function Five() {
  return (
    <div className="App">
      <section class="five">
        <div class="tablet">
            <img src={tablet} alt=""></img>
        </div>
        <div class="first">
            <h1>Price plans</h1>
            <div class="line"></div>
        </div>
        <div class="second">
            <div class="table">
                <h2>Basic</h2>
                <div class="a">
                    <p>✔ Free 30-days trial period</p>
                    <p>✔ Professional design and guidelines for customization</p>
                    <p>✔ Unlimited amount of pages to change</p>
                    <p>✔ 24/7 technical support</p>
                    <p>✔ Advenced security components</p>
                </div>
                <div class="b">
                    <div>
                        <h3>23$</h3>
                        <p><span>/ month</span></p>
                    </div>
                    <button>
                        Buy now
                    </button>
                </div>
            </div>
            <div class="table">
                <h2>Pro</h2>
                <div class="a">
                    <p>✔ Free 30-days trial period</p>
                    <p>✔ Professional design and guidelines for customization</p>
                    <p>✔ Unlimited amount of pages to change</p>
                    <p>✔ 24/7 technical support</p>
                    <p>✔ Advenced security components</p>
                </div>
                <div class="b">
                    <div>
                        <h3>33$</h3>
                        <p><span>/ month</span></p>
                    </div>
                    <button>
                        Buy now
                    </button>
                </div>
            </div>
        </div>
        <div class="obruch">
            <img src={obruch} alt=""></img>
        </div>
    </section>
    </div>
  );
}

export default Five;