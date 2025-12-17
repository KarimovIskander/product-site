import Header from './Header';
import './UI2.css';

const Layout = ({ children }) => {
  return (
    <div className="layout">
      <Header />
      <main className="content">{children}</main>
      <footer className="footer">
        <p>© 2025 Product Management App</p>
      </footer>
    </div>
  );
};

export default Layout;