const LandingPage = () => (
  <div>
    <nav className="navbar-fixed-top">
      <ul>
        <li>
          <a href="#home" className="nav-link">
            Home
          </a>
        </li>
        <li>
          <a href="#sample-code" className="nav-link">
            Sample
          </a>
        </li>
        <li>
          <a href="#features" className="nav-link">
            Features
          </a>
        </li>
        <li>
          <a href="#footer" className="nav-link">
            SignUp
          </a>
        </li>
      </ul>
    </nav>

    <div id="features">
      OI
      <div style={{ height: "100vh" }} />
    </div>

    <footer id="footer">
      <div style={{ height: "100vh" }} />
    </footer>
  </div>
);

export default LandingPage;
