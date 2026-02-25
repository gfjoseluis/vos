import React, { useState, useRef } from 'react';
import { toPng } from 'html-to-image';
import { Download, Type, Palette, Image as ImageIcon, Check } from 'lucide-react';

import logoFondoBlanco from './assets/logoFondoBlanco.png';
import logoFondoRojo from './assets/logoFondoRojo.png';
import logoCorazonRojo from './assets/logoCorazonRojo.png';
import logoCorazonBlanco from './assets/logoCorazonBlanco.png';
//import bgFondoBlanco from './assets/bgFondoBlanco.png';
//import bgFondoRojo from './assets/bgFondoRojo.png';

const Logos = [
  { id: 'logo1', src: logoFondoBlanco, label: 'Plantilla 1' },
  { id: 'logo2', src: logoFondoRojo, label: 'Plantilla 2' },
  { id: 'logo3', src: logoCorazonRojo, label: 'Plantilla 3' },
  { id: 'logo4', src: logoCorazonBlanco, label: 'Plantilla 4' }
];

const fonts = [
  { name: 'Inter', family: "'Inter', sans-serif" },
  { name: 'Montserrat', family: "'Montserrat', sans-serif" },
  { name: 'Oswald', family: "'Oswald', sans-serif" },
  { name: 'Playfair', family: "'Playfair Display', serif" },
  { name: 'Caveat', family: "'Caveat Brush', cursive" }
];

function App() {
  const [surname, setSurname] = useState('BALDELOMAR');
  const [bgColor, setBgColor] = useState('red');
  const [selectedLogo, setSelectedLogo] = useState(Logos[0]);
  const [selectedFont, setSelectedFont] = useState(fonts[0].family);
  const previewRef = useRef(null);

  const downloadImage = async () => {
    if (previewRef.current === null) return;

    try {
      // Configuraciones para asegurar calidad y formato correcto
      const options = {
        cacheBust: true,
        pixelRatio: 2, // Mejora la calidad para redes sociales
        backgroundColor: (bgColor === 'red' || bgColor === 'pattern-red') ? '#e60023' : '#ffffff',
      };

      const dataUrl = await toPng(previewRef.current, options);

      const fileName = `campaña-${surname.toLowerCase() || 'banner'}.png`;
      const link = document.createElement('a');

      link.href = dataUrl;
      link.download = fileName;

      // Asegurar que el link esté en el DOM para algunos navegadores
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

    } catch (err) {
      console.error('Error generating image:', err);
      alert('Hubo un error al generar la imagen. Por favor intenta de nuevo.');
    }
  };

  return (
    <div className="container">
      <h1>CREADOR DE BANNER</h1>

      <div className="app-layout">
        <div className="controls-panel">
          <div className="input-group">
            <label><Type size={16} /> APELLIDO</label>
            <input
              type="text"
              value={surname}
              onChange={(e) => setSurname(e.target.value.toUpperCase())}
              placeholder="Escribe el apellido..."
            />
          </div>

          <div className="input-group">
            <label><Palette size={16} /> COLOR DE FONDO</label>
            <div className="option-grid">
              <div
                className={`color-option ${bgColor === 'red' ? 'active' : ''}`}
                onClick={() => setBgColor('red')}
              >
                <div className="color-preview" style={{ background: '#e60023' }}></div>
                Rojo
              </div>
              <div
                className={`color-option ${bgColor === 'white' ? 'active' : ''}`}
                onClick={() => setBgColor('white')}
              >
                <div className="color-preview" style={{ background: '#ffffff', border: '1px solid #ccc' }}></div>
                Blanco
              </div>
              {/*
              <div
                className={`color-option ${bgColor === 'pattern-red' ? 'active' : ''}`}
                onClick={() => setBgColor('pattern-red')}
              >
                <div className="color-preview" style={{ backgroundImage: `url(${bgFondoRojo})`, backgroundSize: 'cover' }}></div>
                Mosaico Rojo
              </div>
              <div
                className={`color-option ${bgColor === 'pattern-white' ? 'active' : ''}`}
                onClick={() => setBgColor('pattern-white')}
              >
                <div className="color-preview" style={{ backgroundImage: `url(${bgFondoBlanco})`, backgroundSize: 'cover' }}></div>
                Mosaico Blanco
              </div>
              */}
            </div>
          </div>

          <div className="input-group">
            <label><Type size={16} /> TIPOGRAFÍA</label>
            <select value={selectedFont} onChange={(e) => setSelectedFont(e.target.value)}>
              {fonts.map(font => (
                <option key={font.name} value={font.family}>{font.name}</option>
              ))}
            </select>
          </div>

          <div className="input-group">
            <label><ImageIcon size={16} /> SELECCIONAR LOGOTIPO</label>
            <div className="logo-grid">
              {Logos.map(logo => (
                <div
                  key={logo.id}
                  className={`logo-option ${selectedLogo.id === logo.id ? 'active' : ''}`}
                  onClick={() => setSelectedLogo(logo)}
                >
                  <img src={logo.src} alt={logo.label} style={{ width: '100%', height: 'auto', maxHeight: '50px', objectFit: 'contain' }} />
                </div>
              ))}
            </div>
          </div>

          <button className="download-btn" onClick={downloadImage}>
            <Download size={20} /> Descargar para Redes
          </button>
        </div>

        <div className="preview-panel">
          <div
            ref={previewRef}
            className={`image-canvas ${bgColor}`}
            style={{ fontFamily: selectedFont }}
          >
            <div className="canvas-header">
              <span className="canvas-span-los">LOS</span>
              <span className="canvas-surname">
                {surname || 'APELLIDO'}
              </span>
            </div>
            <div className="canvas-phrase">
              Están con
            </div>
            <div className="canvas-logo">
              <img src={selectedLogo.src} alt="logo" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
