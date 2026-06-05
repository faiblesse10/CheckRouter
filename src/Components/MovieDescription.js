import { useParams } from "react-router-dom"
import Rating from '@mui/material/Rating';
const MovieDescription = ({movies}) => {
    const {id} = useParams()

    const found = movies.find((el,i,t)=> el.id == id)

      return (
    <div>
        <h1>{found.title}</h1>
        <img src={found.posterURL} alt="Not Found"/>
        <h2>{found.description}</h2>
        <Rating value={found.rating} readOnly />
        <iframe width="560" height="315" src={found.trailer} title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
    </div>
  )
}

export default MovieDescription