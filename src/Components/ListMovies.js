import CardMovie from "./CardMovie"

const ListMovies=({movies, textFilter,etoileFilter})=>{

    var x =  movies.filter((el,i,t)=> el.title.toUpperCase().includes(textFilter.toUpperCase()) && el.rating >= etoileFilter)
    return(
        <div style={{display:'flex', justifyContent:'space-around', flexWrap :'wrap'}}>
            {

                x.length == 0 ?

                 <h1>Aucun Resultat</h1>

                 :

                x.map((el,i,t)=> <CardMovie el={el}/>)
            }
        </div>
    )
}

export default ListMovies