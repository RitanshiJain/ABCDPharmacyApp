import { Link } from "react-router-dom";

const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div>
      <nav style={styles.nav}>
        <h3>ABCD Pharmacy</h3>
        <div style={styles.links}>
          <Link to="/">Home</Link>
          <Link to="/add">Add Medicine</Link>
          <Link to="/sell">Sell</Link>
        </div>
      </nav>

      <div>{children}</div>
    </div>
  );
};

const styles = {
  nav: {
    display: "flex",
    background: "#7386a4",
    color: "white",
    alignItems: "center",
  },
  links: {
    display: "flex",
    gap: "15px",
  },
};

export default Layout;