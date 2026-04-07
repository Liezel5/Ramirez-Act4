import { Link, Outlet } from 'react-router-dom';

function Navigation() {
  return (
    <>
      <nav>
        <Link to="/">Home</Link> | 
        <Link to="/price-checker">Price Checker</Link> | 
        <Link to="/api-practice">API Practice</Link>
      </nav>
      <Outlet />
    </>
  );
}

export default Navigation;