import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import Header from './modules/Header.js';
import One from './modules/One.js'
import Two from './modules/Two.js'
import Three from './modules/Three.js'
import Four from './modules/Four.js'
import Five from './modules/Five.js'
import Six from './modules/Six.js'
import Seven from './modules/Seven.js'
import Eight from './modules/Eight.js'
import Nine from './modules/Nine.js'
import Ten from './modules/Ten.js'
import Footer from './modules/Footer.js'

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <Header/>
    <One/>
    <Two/>
    <Three/>
    <Four/>
    <Five/>
    <Six/>
    <Seven/>
    <Eight/>
    <Nine/>
    <Ten/>
    <Footer/>
  </React.StrictMode>
);

reportWebVitals();
