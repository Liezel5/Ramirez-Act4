import { useEffect } from 'react';

function HomePage() {
  useEffect(() => {
    document.title = 'Home';
  }, []);

  return (
    <div>
      <h1>Home Page</h1>
      <h2>Conditional Rendering</h2>
      <p>Conditional rendering in React allows you to render different UI based on conditions. For example, using ternary operators or && operator.</p>
      <h2>UseEffect</h2>
      <p>useEffect is a hook that lets you perform side effects in function components, such as fetching data, directly manipulating the DOM, or setting up subscriptions.</p>
      <h2>Routing Components</h2>
      <p>React Router provides components like BrowserRouter, Routes, Route, Link, and Outlet to handle client-side routing in React applications.</p>
    </div>
  );
}

export default HomePage;