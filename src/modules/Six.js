import '../modules/style.css'
import a from '../img/six/1.png'
import b from '../img/six/2.png'
import c from '../img/six/3.png'
import d from '../img/six/4.png'
import e from '../img/six/5.png'
import f from '../img/six/6.png'
import g from '../img/six/7.png'
import o from '../img/six/8.png'


function Six() {
  return (
    <div className="App">
      <section class="six">
        <div class="first">
            <div><h1>Meet the team</h1> <h1>Want to join?</h1></div>
            <div>
                <button>Join us</button>
                <button>See all openings</button>
            </div>
        </div>
        <div class="second">
            <a href="">◁</a>
            <div class="table">
                <div class="ava">
                    <img src={a} alt=""></img>
                    <h2>Martin Fury</h2>
                    <p>CEO & Co-Founder</p>
                </div>
                <div class="ava">
                    <img src={b} alt=""></img>
                    <h2>Timoty Crash</h2>
                    <p>CTO & Co-Founder</p>
                </div>
                <div class="ava">
                    <img src={c} alt=""></img>
                    <h2>Miranda Loudy</h2>
                    <p>Global HRD</p>
                </div>
                <div class="ava">
                    <img src={d} alt=""></img>
                    <h2>Jim Partners</h2>
                    <p>Chief Product Officer</p>
                </div>
                <div class="ava">
                    <img src={e} alt=""></img>
                    <h2>Joe Lee</h2>
                    <p>Lead Product Designer</p>
                </div>
                <div class="ava">
                    <img src={f} alt=""></img>
                    <h2>Alex Sosnovskyi</h2>
                    <p>Technical Lead & Senior Software Engineer</p>
                </div>
                <div class="ava">
                    <img src={g} alt=""></img>
                    <h2>Andy Gupta</h2>
                    <p>CMO & Marketing Operations</p>
                </div>
                <div class="ava">
                    <img src={o} alt=""></img>
                    <h2>Dan Wize-Nicon</h2>
                    <p>UI/UX Designer</p>
                </div>
            </div>
            <a href="">▷</a>
        </div>
    </section>
    </div>
  );
}

export default Six;