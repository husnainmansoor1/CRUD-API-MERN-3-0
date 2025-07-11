import "./PageNotFound.css";

function PageNotFound() {
  return (
    <div className="notfound-container">
      <img src="/404page.png" alt="Page Not Found" className="notfound-image" />
      <h1 className="notFound">404 Page Not Found</h1>
      <p>Oops! The page you're looking for doesn't exist.</p>
    </div>
  );
}

export default PageNotFound;
