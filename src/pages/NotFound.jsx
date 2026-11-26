import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <section>
      <h1>404 - Page Not Found</h1>
      <p>Oops! The page you’re looking for doesn’t exist or may have been moved. Please return to the homepage or explore our website to find what you need.</p>
      <p><Link to="/">Back to Home</Link></p>
    </section>
  )
}

export default NotFound