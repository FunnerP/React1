import '../modules/style.css'
import tablet from '../img/five/tablet.png'
import obruch from '../img/five/obruch.png'


function Ten() {
  return (
    <div className="App">
      <section class="ten">
        <div class="back">
            <div class="tablet">
                <img src={tablet} alt=""></img>
            </div>
            <div class="obruch">
                <img src={obruch} alt=""></img>
            </div>
        </div>
        <div class="first">
            <h1>Contact us</h1>
            <div>
                <p>The most popular questions are listed in the FAQs section. We are happy to help you with any of your questions, wishes and objections.</p>
                <p><span>Support service will contact you within 48 hours.</span></p>
            </div>
        </div>
        <div class="second">
            <div>
                <p>How can we call you?</p>
                <input type="text" placeholder="Enter your name"></input>
                <p>How can we contact you?</p>
                <input type="text" placeholder="Enter your email"></input>
                <p>How can we help you?</p>
                <input type="text" placeholder="Enter your message"></input>
            </div>
            <button>Submit</button>
        </div>
    </section>
    </div>
  );
}

export default Ten;