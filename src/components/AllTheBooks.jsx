import { Component } from 'react'
import { Button, ButtonGroup, Card, Col, Row } from 'react-bootstrap'
import fantasy from '../data/fantasy.json' // con Vite i .json si importano come moduli ES

const ORDINAMENTI = [
  { id: 'titolo', etichetta: 'Titolo' },
  { id: 'prezzo-asc', etichetta: 'Prezzo ↑' },
  { id: 'prezzo-desc', etichetta: 'Prezzo ↓' },
]

const confronti = {
  titolo: (a, b) => a.title.localeCompare(b.title),
  'prezzo-asc': (a, b) => a.price - b.price,
  'prezzo-desc': (a, b) => b.price - a.price,
}

const euro = new Intl.NumberFormat('it-IT', { style: 'currency', currency: 'EUR' })

class AllTheBooks extends Component {
  state = {
    ordine: 'titolo',
  }

  render() {
    // toSorted() restituisce un nuovo array: fantasy non viene modificato
    const libri = fantasy.toSorted(confronti[this.state.ordine])

    return (
      <>
        <ButtonGroup className="mb-3" aria-label="Ordina i libri">
          {ORDINAMENTI.map((o) => (
            <Button
              key={o.id}
              variant={o.id === this.state.ordine ? 'dark' : 'outline-dark'}
              onClick={() => this.setState({ ordine: o.id })}
            >
              {o.etichetta}
            </Button>
          ))}
        </ButtonGroup>

        <Row className="g-3">
          {libri.map((book) => (
            <Col xs={12} sm={6} md={4} lg={3} key={book.asin}>
              <Card className="book-cover">
                <Card.Img variant="top" src={book.img} alt={book.title} />
                <Card.Body>
                  <Card.Title className="fs-6">{book.title}</Card.Title>
                  <Card.Text>{euro.format(book.price)}</Card.Text>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </>
    )
  }
}

export default AllTheBooks
