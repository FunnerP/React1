import '../modules/style.css'
import balls from '../img/four/balls.png'
import tridva from '../img/four/tridva.png'

function Four() {
  return (
    <div className="App">
      <section class="four">
        <div class="first">
            <h2>No need to know any technologies</h2>
            <div class="line"></div>
        </div>
        <div class="second">
            <img src={balls} alt=""></img>
            <div>
                <h2>Easy to understand</h2>
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut fringilla interdum aliquet. Nulla viverra quam sit amet lacus accumsan, ac interdum nibh eleifend. Aliquam at elit at diam congue aliquam at eu felis. Vestibulum sed massa bibendum, porta ex consectetur, commodo tellus.</p>
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut fringilla interdum aliquet. Nulla viverra quam sit amet lacus accumsan, ac interdum nibh eleifend. Aliquam at elit at diam congue aliquam at eu felis.</p>
                <h3>🟥 learn more</h3>
            </div>
        </div>
        <div class="first">
            <div class="line"></div>
            <h2>Reuse the sections</h2>
        </div>
        <div class="second">
            <div>
                <h2>Easy to change</h2>
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut fringilla interdum aliquet. Nulla viverra quam sit amet lacus accumsan, ac interdum nibh eleifend. Aliquam at elit at diam congue aliquam at eu felis. Vestibulum sed massa bibendum, porta ex consectetur, commodo tellus.</p>
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut fringilla interdum aliquet. Nulla viverra quam sit amet lacus accumsan, ac interdum nibh eleifend. Aliquam at elit at diam congue aliquam at eu felis.</p>
                <h3>🟥 learn more</h3>
            </div>
            <img src={tridva} alt=""></img>
        </div>
    </section>
    </div>
  );
}

export default Four;