import Rating from '@mui/material/Rating';
import { Button } from 'react-bootstrap';

const FilterMovies=({setTextFilter, setEtoileFilter,textFilter,etoileFilter})=>{

    const resetFilter=()=>{
        setTextFilter("")
        setEtoileFilter(0)
    }
    return(
        <div>
            <input value={textFilter} type='text' onChange={(e)=> setTextFilter(e.target.value)}/>
            <Rating value={etoileFilter} onChange={(e)=> setEtoileFilter(e.target.value)}/>
            <Button variant='warning' onClick={resetFilter}>Reset</Button>
        </div>
    )
}

export default FilterMovies