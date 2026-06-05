import AddMovie from "./AddMovie"
import FilterMovies from "./FilterMovies"
import ListMovies from "./ListMovies"

const Movies=({setTextFilter, setEtoileFilter, textFilter,etoileFilter,movies,setMovies})=>{
    return(
        <div>
            <FilterMovies setTextFilter={setTextFilter} setEtoileFilter={setEtoileFilter} textFilter={textFilter} etoileFilter={etoileFilter}/>
            <AddMovie movies={movies} setMovies={setMovies} />
            <ListMovies movies={movies} textFilter={textFilter} etoileFilter={etoileFilter}/>
        </div>
    )
}

export default Movies