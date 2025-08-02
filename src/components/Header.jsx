import "../layouts/Header.css";
import { Container } from "react-bootstrap";

function Header({ setSearchLetter }) {
  const handleSearchChange = (e) => {
    const val = e.target.value.trim().toLowerCase();
    if (val.length === 1 || val.length === 0) {
      setSearchLetter(val);
    }
  };
  return (
    <header className="main_section">
      <Container>
        <nav>
          <a className="logo" href="#">
            <img src="/image (1).webp" alt="logo" />
          </a>
          <search className="search" >
            <input type="search" placeholder="Search For Recipes" onChange={handleSearchChange} />
          </search>
        </nav>
      </Container>
    </header>
  );
}

export default Header;
