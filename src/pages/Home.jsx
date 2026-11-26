import Card from '../components/Card'

function Home() {
  return (
    <section>
      <h1>Welcome to MyWebsite</h1>
      <p>Welcome to our website, where we provide reliable, professional, and quality services to meet your needs. Our goal is to deliver the best experience through trust, dedication, and customer satisfaction.</p>
      
      <div className="cards">
        <Card title="Fast" desc="Quick and efficient services delivered on time." />
        <Card title="Secure" desc="Safe, reliable, and trusted solutions for your peace of mind." />
        <Card title="Affordable" desc="Quality services at competitive and budget-friendly prices." />
      </div>
    </section>
  )
}

export default Home