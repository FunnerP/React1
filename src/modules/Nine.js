import '../modules/style.css'
import a from '../img/nine/m1.png'
import b from '../img/nine/m2.png'
import c from '../img/nine/m3.jpg'



function Nine() {
  return (
    <div className="App">
      <section class="nine">
        <div class="first">
            <h1>In the press</h1>
            <button>View more</button>
        </div>
        <div class="second">
            <div class="table">
                <img src={a} alt=""></img>
                <button>Must to read</button>
                <h2>Newsletters template: blog posts, articles, features, sales</h2>
                <p>🟥 read more</p>
            </div>
            <div class="table">
                <img src={b} alt=""></img>
                <button>New</button>
                <h2>Nextgen - new temlate about games and industry</h2>
                <p>🟥 read more</p>
            </div>
            <div class="table">
                <img src={c} width="418" alt=""></img>
                <button>Must to read</button>
                <h2>Enigma Software for startups is the best choice</h2>
                <p>🟥 read more</p>
            </div>
        </div>
    </section>
    </div>
  );
}

export default Nine;