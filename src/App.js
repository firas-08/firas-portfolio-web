import React, { useState, useEffect } from 'react';
import ChatBox from './components/ChatBox';
import AnimatedBackground from './components/AnimatedBackground';
import ProjectCard from './components/ProjectCard';
import ProjectModal from './components/ProjectModal';
import { projectsData } from './data/projectsData';
import './styles/App.css';
import './styles/chatbot.css';
import './styles/projects.css';

function App() {
    const [showChatbot, setShowChatbot] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [selectedProject, setSelectedProject] = useState(null);

    useEffect(() => {
        window.scrollTo(0, 0); // Always scroll to top on load
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    console.log('Mes projets :', projectsData);
    return (
        <div className="App">
            <AnimatedBackground />
            
            <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
                <div className="nav-container">
                    <div className="logo">
                        <span className="logo-math">∫</span>
                        <span className="logo-text">Firas.AI</span>
                        <span className="logo-code">{'</>'}</span>
                    </div>
                    <div className="nav-links">
                        <a href="#home">Accueil</a>
                        <a href="#about">À propos</a>
                        <a href="#features">Fonctionnalités</a>
                        <a href="#projects">Projets</a>
                        <a href="#chatbot">Chatbot</a>
                    </div>
                </div>
            </nav>

            <section id="home" className="hero-section">
                <div className="hero-content">
                    <div className="floating-symbols">
                        <span className="symbol">π</span>
                        <span className="symbol">∑</span>
                        <span className="symbol">∞</span>
                        <span className="symbol">∫</span>
                        <span className="symbol">λ</span>
                        <span className="symbol">{'</>'}  </span>
                        <span className="symbol">{'{ }'}</span>
                        <span className="symbol">∂</span>
                    </div>
                    <h1 className="hero-title">
                        Bienvenue dans l'univers de
                        <span className="gradient-text"> Firas</span>
                    </h1>
                    <p className="hero-subtitle">
                        Où les mathématiques rencontrent l'informatique 🚀
                    </p>
                    <div className="hero-description">
                        <p>Intelligence artificielle • Machine Learning • Mathématiques appliquées</p>
                    </div>
                    <a 
                        href="#chatbot"
                        className="cta-button"
                        onClick={() => setShowChatbot(true)}
                        style={{ textDecoration: 'none' }}
                    >
                        <span>Discuter avec mon IA</span>
                        <span className="button-icon">→</span>
                    </a>
                </div>
                <div className="hero-visual">
                    <div className="code-window">
                        <div className="window-header">
                            <span className="dot red"></span>
                            <span className="dot yellow"></span>
                            <span className="dot green"></span>
                        </div>
                        <div className="code-content">
                            <code>
                                <span className="keyword">def</span> <span className="function">intelligence</span>():<br/>
                                &nbsp;&nbsp;&nbsp;&nbsp;<span className="keyword">return</span> <span className="string">"∞"</span><br/><br/>
                                <span className="comment"># Math + Code = Magic ✨</span>
                            </code>
                        </div>
                    </div>
                </div>
            </section>

            <section id="about" className="about-section">
                <div className="section-container">
                    <h2 className="section-title">
                        <span className="title-icon">📐</span>
                        À propos de moi
                    </h2>
                    <div className="about-cards">
                        <div className="card card-math">
                            <div className="card-icon">∑</div>
                            <h3>Mathématiques</h3>
                            <p>Passionné par l'analyse, l'algèbre et les statistiques</p>
                            <div className="card-formula">
                                e<sup>iπ</sup> + 1 = 0
                            </div>
                        </div>
                        <div className="card card-cs">
                            <div className="card-icon">{'</>'}</div>
                            <h3>Informatique</h3>
                            <p>Développement, algorithmes et intelligence artificielle</p>
                            <div className="card-formula">
                                while(true) {'{ code(); }'}
                            </div>
                        </div>
                        <div className="card card-ai">
                            <div className="card-icon">🤖</div>
                            <h3>Intelligence Artificielle</h3>
                            <p>Machine Learning, Deep Learning et NLP</p>
                            <div className="card-formula">
                                f(x) = neural_network(x)
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section id="features" className="features-section">
                <div className="section-container">
                    <h2 className="section-title">
                        <span className="title-icon">⚡</span>
                        Ce que je sais faire
                    </h2>
                    <div className="features-grid">
                        <div className="feature-item">
                            <div className="feature-number">01</div>
                            <h3>Full-Stack Software Engineering</h3>
                            <p>Maîtrise approfondie de la programmation système et applicative : C, C++, Java, Python, JavaScript, gestion mémoire, compilation, API REST, architecture backend (FastAPI) et frontend (React).</p>
                            <div className="feature-tags">
                                <span className="tag">C/C++</span>
                                <span className="tag">Java</span>
                                <span className="tag">Python</span>
                                <span className="tag">React</span>
                                <span className="tag">FastAPI</span>
                            </div>
                        </div>
                        <div className="feature-item">
                            <div className="feature-number">02</div>
                            <h3>Machine Learning & Deep Learning</h3>
                            <p>Compétences solides en TensorFlow, PyTorch, Scikit-Learn, NLP, Transformers, BERT, Llama, modèles génératifs. Projets concrets alignés avec les stages en IA.</p>
                            <div className="feature-tags">
                                <span className="tag">PyTorch</span>
                                <span className="tag">Transformers</span>
                                <span className="tag">BERT</span>
                                <span className="tag">NLP</span>
                                <span className="tag">LLMs</span>
                            </div>
                        </div>
                        <div className="feature-item">
                            <div className="feature-number">03</div>
                            <h3>Data Science & MLOps Foundations</h3>
                            <p>Traitement et analyse de données : Pandas, NumPy, Matplotlib, régression, statistiques, validation croisée, optimisation, pipelines ML. Très demandé en stage IA/Data.</p>
                            <div className="feature-tags">
                                <span className="tag">Pandas</span>
                                <span className="tag">NumPy</span>
                                <span className="tag">Scikit-Learn</span>
                                <span className="tag">MLOps</span>
                            </div>
                        </div>
                        <div className="feature-item">
                            <div className="feature-number">04</div>
                            <h3>Applied Mathematics for AI</h3>
                            <p>Fondamentaux mathématiques pour l'IA : probabilités, statistiques, optimisation, modèles linéaires, algèbre linéaire, méthodes variationnelles, fondements théoriques du ML.</p>
                            <div className="feature-tags">
                                <span className="tag">Probabilités</span>
                                <span className="tag">Optimisation</span>
                                <span className="tag">Statistiques</span>
                                <span className="tag">Algèbre</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section id="projects" className="projects-section">
                <div className="projects-container">
                    <div className="projects-header">
                        <div className="projects-label">Portfolio</div>
                        <h2 className="projects-title">Mes Projets</h2>
                        <p className="projects-subtitle">
                            Découvrez mes travaux en machine learning, analyse statistique et intelligence artificielle. 
                            Chaque projet démontre mes compétences techniques et ma capacité à résoudre des problèmes complexes.
                        </p>
                    </div>
                    <div className="projects-grid">
                        {Array.isArray(projectsData) && projectsData.map((project) => (
                            <ProjectCard
                                key={project.id}
                                project={project}
                                onClick={() => setSelectedProject(project)}
                            />
                        ))}
                    </div>
                </div>
            </section>

            <section id="chatbot" className="chatbot-section">
                <div className="section-container">
                    <h2 className="section-title">
                        <span className="title-icon">💬</span>
                        Discutez avec mon IA
                    </h2>
                    <p className="chatbot-intro">
                        Posez-moi vos questions sur les mathématiques, l'informatique ou l'IA !
                    </p>
                    <div className="chatbot-wrapper">
                        <ChatBox showChatbot={showChatbot} />
                    </div>
                </div>
            </section>

            <footer className="footer">
                <div className="footer-content">
                    <div className="footer-section">
                        <h3>Firas.AI</h3>
                        <p>Votre assistant intelligent pour les mathématiques et l'informatique</p>
                    </div>
                    <div className="footer-section">
                        <h4>Liens rapides</h4>
                        <a href="#home">Accueil</a>
                        <a href="#about">À propos</a>
                        <a href="#features">Fonctionnalités</a>
                    </div>
                    <div className="footer-section">
                        <h4>🧠 Deep Connection</h4>
                        <div className="footer-formula">
                            Finding your soulmate is like training a neural net:
                            <br/>
                            Millions of iterations (dates),
                            <br/>
                            occasional vanishing gradients (ghosting),
                            <br/>
                            but when it converges... magic! ✨
                        </div>
                    </div>
                </div>
                <div className="footer-bottom">
                    <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', marginBottom: '12px' }}>
                        <a
                            href="/projects/Firas_Zaghdoudi_CV.pdf"
                            className="project-card-btn cv-btn"
                            download
                            style={{ background: 'linear-gradient(90deg, #4f8cff, #38e8ff)', color: '#fff', borderRadius: '6px', padding: '8px 16px', textDecoration: 'none', fontWeight: 'bold', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}
                        >
                            Télécharger mon CV
                        </a>
                        <a
                            href="mailto:firas@example.com"
                            className="project-card-btn mail-btn"
                            style={{ background: 'linear-gradient(90deg, #ff4f8c, #ff38e8)', color: '#fff', borderRadius: '6px', padding: '8px 16px', textDecoration: 'none', fontWeight: 'bold', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}
                        >
                            M'envoyer un mail
                        </a>
                    </div>
                    <p>© 2025 Firas.AI - Made with ❤️, Math 📐 and Code 💻</p>
                </div>
            </footer>

            {selectedProject && (
                <ProjectModal 
                    project={selectedProject} 
                    onClose={() => setSelectedProject(null)} 
                />
            )}
        </div>
    );
}

export default App;
