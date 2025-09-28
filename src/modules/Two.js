import '../modules/style.css'
import frame from '../img/two/Frame.png'


function Two() {
  return (
    <div className="App">
      <section className="two">
        <div className="frame">
            <img src={frame} alt=""></img>
        </div>
        <div className="first">
            <h1>
                Get to know our main features
            </h1>
            <button>
                <p>Buy now</p>
            </button>
        </div>
        <div className="second">
            <div className="table">
                <h2>Simple</h2>
                <p>Here you will not find complex technological solutions that will baffle you.</p>
                <div>
                    <p>⚙️ Save your resources on development</p>
                    <p>🪟 Easy to understand</p>
                    <p>👤 User friendly</p>
                </div>
            </div>
            <div className="table">
                <h2>Customizable</h2>
                <p>You can reuse blocks and individual elements to create something unique on your website.</p>
                <div>
                    <p>🔁 Reuse the sections and create your own style</p>
                    <p>⌛ Save your time</p>
                    <p>⚙️ Save your resources on development</p>
                    <p>⚡ Unique design</p>
                </div>
            </div>
            <div className="table">
                <h2>Stylish</h2>
                <p>Right and without unnecessary tinsel, just scroll through this template and you will see.</p>
                <div>
                    <p>⚡ Unique design</p>
                    <p>⭐ Unforgettable 3D elements and trendy glass-effect</p>
                    <p>🧰 Design that drives an industry</p>
                </div>
            </div>
        </div>
    </section>
    </div>
  );
}

export default Two;