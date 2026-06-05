import Card from 'react-bootstrap/Card';
import Rating from '@mui/material/Rating';
import { Link } from 'react-router-dom';
const CardMovie=({el})=>{
    return(
    <Card style={{ width: '18rem' }}>
      <Link to={`/MovieDescription/${el.id}`}>
      <Card.Img variant="top" src={el.posterURL} />
      </Link>
      <Card.Body>
        <Card.Title>{el.title}</Card.Title>
        <Card.Text>
          {el.description}
        </Card.Text>
        <Rating value={el.rating} readOnly />
      </Card.Body>
    </Card>
    )
}

export default CardMovie