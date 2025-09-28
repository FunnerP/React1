import '../modules/style.css'
import tritri from '../img/eight/tritri.png'
import triche from '../img/eight/triche.png'
import negr from '../img/eight/negr.png'

function Eight() {
  return (
    <div className="App">
      <section class="eight">
        <div class="tritri">
            <img src={tritri} alt=""></img>
        </div>
        <div class="triche">
            <img src={triche} alt=""></img>
        </div>
        <div class="toper">
            <h1>People talk about us</h1>
            <div class="line"></div>
        </div>

        <div class="main">
            <div class="first">
                <img src={negr} alt=""></img>
            </div>
            <div class="second">
                <div class="verh">
                    <div class="a">
                        <h2>Joe Smith</h2>
                        <p>CEO at Flatty</p>
                    </div>
                    <div class="b">
                        <p>⭐⭐⭐⭐⭐</p>
                    </div>
                </div>
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut fringilla interdum aliquet. Nulla viverra quam sit amet lacus accumsan, ac interdum nibh eleifend.</p>
            </div>
        </div>
    </section>
    </div>
  );
}

export default Eight;