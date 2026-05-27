import { Accordion, Container } from 'react-bootstrap'
import PageHeader from '../components/ui/PageHeader'
import Reveal from '../components/ui/Reveal'
import faqData from '../data/FAQ.json'

export default function FAQ() {
  return (
    <section className="bg-zinc-900/40 px-4 pb-20 pt-28 sm:px-6">
      <Container className="max-w-[900px]">
        <PageHeader
          label="Help Center"
          title="FAQ"
          description="Find answers to common questions about courses, registration, and platform access."
        />

        <Reveal>
          <Accordion className="accordion-forest" defaultActiveKey="0">
            {faqData.map((item, index) => (
              <Accordion.Item eventKey={String(index)} key={item.id}>
                <Accordion.Header>{item.question}</Accordion.Header>
                <Accordion.Body>{item.answer}</Accordion.Body>
              </Accordion.Item>
            ))}
          </Accordion>
        </Reveal>
      </Container>
    </section>
  )
}
