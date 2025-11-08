export default function Header() {
    return (
        <header className="navbar navbar-expand-lg navbar-light bg-white shadow-sm">
            <div className="container">
                {/* COLOQUE SEU NOME */}
                <a className="navbar-brand fw-bold" href="#">Atak</a>

                <button 
                    className="navbar-toggler" 
                    type="button" 
                    data-bs-toggle="collapse"
                    data-bs-target="#navMenu"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div className="collapse navbar-collapse" id="navMenu">
                    <ul className="navbar-nav ms-auto">
                        {/* li.nav-item*4 */}
                        <li className="nav-item"><a href="#projects" className="nav-link">Projetos</a></li>
                        <li className="nav-item"><a href="#testimonials" className="nav-link">Depoimentos</a></li>
                        <li className="nav-item"><a href="#contact" className="nav-link">Contatos</a></li>
                        <li className="nav-item"><a href="#contact" className="btn btn-outline-primary ms-3">Contrate-me</a>
                        </li>

                    </ul>

                </div>
            </div>
        </header>
    )
}