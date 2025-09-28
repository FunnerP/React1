import '../modules/style.css'
import back from '../img/three/back.png'


function Three() {
  return (
    <div className="App">
      <section className="three">
        <div className="first">
            <h1>Watch video to discover advantages</h1>
            <div className="line"></div>
        </div>
        <div className="back">
            <img src={back} alt=""></img>
        </div>
    </section>
    </div>
  );
}

export default Three;