import Card from '../components/Card'

const services = [
  { id: 1, title: 'Web Design', desc: 'We offer a wide range of services tailored to meet our customers’ needs. With a focus on quality, efficiency, and customer satisfaction, we ensure reliable solutions for every requirement.' },
  { id: 2, title: 'Development', desc: 'We offer a wide range of services tailored to meet our customers’ needs. With a focus on quality, efficiency, and customer satisfaction, we ensure reliable solutions for every requirement.' },
  { id: 3, title: 'Support', desc: '24/7 help and maintenance.' },
]

function Services() {
  return (
    <section>
      <h1>Our Services</h1>
      <div className="cards">
        {services.map((s) => (
          <Card key={s.id} title={s.title} desc={s.desc} />
        ))}
      </div>
    </section>
  )
}

export default Services