

function Footer() {
  return (
    <div>

    <div>
      <footer className="custom-footer">
        <div className="container-fluid">
          {/* Section Contacts */}
          <div className="row justify-content-around py-5">
            <div className="col-xl-3 col-md-6 col-sm-6 col-12 mb-4">
              <div className="footer-card">
                <div className="card-body">
                  <h5 className="mb-4">Contact pour le parrainage</h5>
                  <div className="contact-person">
                    <h6 className="mb-2"><strong>Ankita Mehra</strong></h6>
                    <p className="mb-1">
                      <i className="fas fa-envelope me-2"></i>
                      Ankita@gmail.com
                    </p>
                    <p>
                      <i className="fas fa-phone me-2"></i>
                      +91 99109 4697
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="col-xl-3 col-md-6 col-sm-6 col-12 mb-4">
              <div className="footer-card">
                <div className="card-body">
                  <h5 className="mb-4">Questions sur l'inscription</h5>
                  <div className="contact-person">
                    <h6 className="mb-2"><strong>Mahesh Pal</strong></h6>
                    <p className="mb-1">
                      <i className="fas fa-envelope me-2"></i>
                      Mahesh@gmail.com
                    </p>
                    <p>
                      <i className="fas fa-phone me-2"></i>
                      +91 80109 4697
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="col-xl-3 col-md-6 col-sm-6 col-12 mb-4">
              <div className="footer-card">
                <div className="card-body">
                  <h5 className="mb-4">Questions générales</h5>
                  <div className="contact-person">
                    <h6 className="mb-2"><strong>Priya Sharma</strong></h6>
                    <p className="mb-1">
                      <i className="fas fa-envelope me-2"></i>
                      Priya@gmail.com
                    </p>
                    <p>
                      <i className="fas fa-phone me-2"></i>
                      +91 70109 4697
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="col-xl-3 col-md-6 col-sm-6 col-12 mb-4">
              <div className="footer-card">
                <div className="card-body">
                  <h5 className="mb-4">Support technique</h5>
                  <div className="contact-person">
                    <h6 className="mb-2"><strong>Kunal Sinha</strong></h6>
                    <p className="mb-1">
                      <i className="fas fa-envelope me-2"></i>
                      Kunal@gmail.com
                    </p>
                    <p>
                      <i className="fas fa-phone me-2"></i>
                      +91 77109 4697
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Section Liens et Réseaux Sociaux */}
          <div className="row justify-content-around py-4">
            <div className="col-xl-3 col-md-6 col-sm-6 col-12 footer-links">
              <ul className="list-unstyled">
                <li className="link-title">Pour les entreprises</li>
                <li>Devenir partenaire</li>
                <li>Télécharger la brochure</li>
                <li>Conditions de partenariat</li>
              </ul>
            </div>
            
            <div className="col-xl-3 col-md-6 col-sm-6 col-12 footer-links">
              <ul className="list-unstyled">
                <li className="link-title">Pour les participants</li>
                <li>S'inscrire maintenant</li>
                <li>Voir le programme</li>
                <li>FAQ</li>
              </ul>
            </div>
            
            <div className="col-xl-3 col-md-6 col-sm-6 col-12 footer-links">
              <ul className="list-unstyled">
                <li className="link-title">Nos initiatives</li>
                <li>Facilitateurs</li>
                <li>Acteurs du changement</li>
                <li>Partenaires</li>
              </ul>
            </div>
            
            <div className="col-xl-3 col-md-6 col-sm-6 col-12">
              <ul className="list-unstyled">
                <li className="link-title mb-3">Suivez-nous sur les réseaux</li>
                <li className="social-icons">
                  <a href="#" aria-label="Facebook">
                    <i className="fab fa-facebook-f"></i>
                  </a>
                  <a href="#" aria-label="Twitter">
                    <i className="fab fa-twitter"></i>
                  </a>
                  <a href="#" aria-label="Instagram">
                    <i className="fab fa-instagram"></i>
                  </a>
                  <a href="#" aria-label="LinkedIn">
                    <i className="fab fa-linkedin-in"></i>
                  </a>
                  <a href="#" aria-label="YouTube">
                    <i className="fab fa-youtube"></i>
                  </a>
                </li>
              </ul>
            </div>
          </div>
          
          {/* Section Marque */}
          <div className="row brand-section justify-content-center py-3">
            <div className="col text-center">
              <h6 className="mb-0">
                <img 
                  className="brand-logo" 
                  src="https://i.imgur.com/4966XGA.png" 
                  alt="Logo de l'entreprise" 
                />
                <strong>BBBootstrap.com</strong>
              </h6>
              <p className="mt-2 mb-0 copyright-text">
                Tous droits réservés &copy; 2023
              </p>
            </div>
          </div>
        </div>
        
        <hr className="colored" />
      </footer>
    </div>
  

    </div>
  )
}

export default Footer