import React from 'react';
import foto from './images.png'; // Troque pelo nome da sua imagem

function App() {
  const styles = {
    container: {
      display: 'flex',
      maxWidth: '900px',
      margin: '40px auto',
      backgroundColor: '#fff',
      boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
      borderRadius: '10px',
      overflow: 'hidden',
      fontFamily: 'Segoe UI, Tahoma, Geneva, Verdana, sans-serif',
    },
    leftColumn: {
      backgroundColor: '#138143ff',
      color: '#fff',
      padding: '30px 20px',
      width: '30%',
      textAlign: 'center',
    },
    rightColumn: {
      padding: '30px',
      width: '70%',
    },
    profilePic: {
      width: '120px',
      height: '120px',
      objectFit: 'cover',
      borderRadius: '50%',
      marginBottom: '20px',
      border: '3px solid white',
    },
    sectionTitle: {
      borderBottom: '2px solid #2e8b57',
      paddingBottom: '5px',
      marginTop: '20px',
      marginBottom: '10px',
    },
    link: {
      color: '#2e8b57',
      textDecoration: 'none',
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.leftColumn}>
        <img src={foto} alt="Foto de Perfil" style={styles.profilePic} />
        <h2>VITO BARBOSA CAMBREA BONONI</h2>
        <p><strong>Email:</strong> vitobononidev@gmail.com</p>
        <p><strong>Telefone:</strong> 11-954556885</p>
        <p><strong>Endereço:Av.Padre Arlindo Vieira 1035</strong> São Paulo - SP</p>

        <h3 style={{ marginTop: '30px' }}>Habilidades</h3>
        <ul style={{ textAlign: 'left', paddingLeft: '20px' }}>
          <li>HTML / CSS</li>
          <li>JavaScript</li>
          <li>React</li>
          <li>Git / GitHub</li>
        </ul>
      </div>

      <div style={styles.rightColumn}>
        <section>
          <h3 style={styles.sectionTitle}>Objetivo</h3>
          <p>Atuar como desenvolvedor front-end com foco em React.</p>
        </section>

        <section>
          <h3 style={styles.sectionTitle}>Formação</h3>
          <ul>
            <li>Curso Técnico em Informática – SENAI (2022 – 2023)</li>
            <li>Curso de React – Alura (2024)</li>
          </ul>
        </section>

        <section>
          <h3 style={styles.sectionTitle}>Experiência</h3>
          <ul>
            <li>Estágio na Empresa X – Desenvolvedor Júnior (2023)</li>
          </ul>
        </section>

        <section>
          <h3 style={styles.sectionTitle}>Projetos</h3>
          <ul>
            <li><strong>Portfólio Pessoal:</strong> <a href="https://github.com/joaopedro/portfolio" style={styles.link}>github.com/joaopedro/portfolio</a></li>
            <li><strong>Clone do Netflix:</strong> Projeto React com consumo de API</li>
          </ul>
        </section>
      </div>
    </div>
  );
}

export default App;