import {
  Navbar as BootstrapNavbar,
  Nav,
  Container,
  Form,
  FormControl,
  Button,
  NavDropdown,
} from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";


const AppNavbar = () => {
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    const query = e.target.search.value;
    if (query.trim()) {
      navigate(`/search/${query}`);
    }
  };

  return (
    <BootstrapNavbar expand="lg" className="main-navbar" fixed="top">
      <Container>
        {/* BRAND */}
        <BootstrapNavbar.Brand as={Link} to="/" className="brand">
          E<span>Commerce</span>
        </BootstrapNavbar.Brand>

        <BootstrapNavbar.Toggle />

        <BootstrapNavbar.Collapse>
          {/* LEFT */}
          <Nav className="me-auto nav-left">
            <Nav.Link as={Link} to="/" className="nav-link-custom">
              Home
            </Nav.Link>

            <NavDropdown title="Categories" className="nav-link-custom">
              <NavDropdown.Item>Electronics</NavDropdown.Item>
              <NavDropdown.Item>Fashion</NavDropdown.Item>
              <NavDropdown.Item>Mobiles</NavDropdown.Item>
              <NavDropdown.Item>Groceries</NavDropdown.Item>
            </NavDropdown>
          </Nav>

          {/* SEARCH */}
          <Form className="search-box" onSubmit={handleSearch}>
            <FormControl
              type="search"
              name="search"
              placeholder="Search products, brands..."
              className="search-input"
            />
            <button type="submit" className="search-icon">
              🔍
            </button>
          </Form>

          {/* RIGHT */}
          <Nav className="nav-right">
            <Button as={Link} to="/login" className="login-btn mb-2 fw-bolder">
              Login
            </Button>
          </Nav>
        </BootstrapNavbar.Collapse>
      </Container>
    </BootstrapNavbar>
  );
};

export default AppNavbar;
