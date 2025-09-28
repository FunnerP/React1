import '../modules/style.css'
import redball from '../img/seven/redball.png'

function Seven() {
  return (
    <div className="App">
      <section class="seven">
        <div class="redball">
                <img src={redball} alt=""></img>
            </div>
        <div class="first">
            <h1>Frequently asked questions</h1>
        </div>
        <div class="second">
            <h2>🔻 Make the FAQs easy to find</h2>
            <h2>🔻 Keep answers short</h2>
            <h2>🔻 Write the FAQ sheet in an actual question-and-answer format</h2>
            <h2>🔻 Write questions from the point of view of your customer</h2>
        </div>
    </section>
    </div>
  );
}

export default Seven;