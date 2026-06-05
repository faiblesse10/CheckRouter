import { useState } from 'react';
import './App.css';
import NavMovies from './Components/NavMovies';
import { Route, Routes } from 'react-router-dom';
import Home from './Components/Home';
import Movies from './Components/Movies';
import MovieDescription from './Components/MovieDescription';

function App() {

  const [movies, setMovies] = useState(
    [
    {title : 'Dachra', description :'Yasmine, étudiante en journalisme, et ses deux amis Walid et Bilel qui cherchent à élucider le mystère d’un vieux crime, commis il y a plus de 25 ans. Au milieu de nulle part, une femme avait été trouvée mutilée et presque morte. Une fois leur investigation terminée, ils vont se trouver dans une forêt où ils allaient découvrir un petit village isolé appelé “Dachra”. Coincé dans ce territoire inconnu, le trio va essayer de fuir l’horreur. Auront-ils réussi à s’échapper ?',posterURL:'https://pictures.artify.tn/media/r9p6ux7liv6q4pxabgwi.jpg?width=200',rating : 5, id : Math.random(), trailer : "https://www.youtube.com/embed/a5_WTF7KtYQ?si=ScJt5mw3qjSQfBj7"},
    {title : 'Rebelote', description :'C’est l’histoire de trois tunisiens que rien ne les relie dans la vie quotidienne à part le fait qu’ils sont accros à la drague via Facebook. Un jour ils tombent dans le piège d’une femme qui leur donne rendez-vous dans un endroit retiré et les braque avec l’aide d’un gang. Et c’est là qu’un phénomène surnaturel se produit et nos trois personnages se retrouvent sans le savoir projetés dans le passé…',posterURL:'https://pictures.artify.tn/media/ezxhsrwyexyglmoitxlh.jpg?width=200',rating : 3, id : Math.random(), trailer : "https://www.youtube.com/embed/kxl_bq7xX_U?si=WxUX2772KTpW8480"},
    {title : 'Noce d’été', description :'Hamid est journaliste, la trentaine passée et il vit son célibat avec sa famille petite bourgeoise comme un échappatoire pour ne pas ressembler aux siens. Sa famille veut le marier à tout prix avec sa voisine Rym (30 ans) pour mettre fin à ses hésitations, et aux mauvaises langues qui n’épargnent pas les célibataires endurcis. N’osant s’opposer à la décision de mariage de sa famille, Hamid préfère fuir l’atmosphère des préparatifs…',posterURL:'https://pictures.artify.tn/media/zhkfzolegpiij9rzf3ui.jpg?width=200',rating : 5, id : Math.random(), trailer : "https://www.youtube.com/embed/c8iLwfMga-k?si=X9JcDnnztJQ4eo34"},
    {title : 'A Peine J’ouvre Les Yeux', description :'Tunis, été 2010, quelques mois avant la Révolution, Farah 18 ans passe son bac et sa famille l’imagine déjà médecin… mais elle ne voit pas les choses de la même manière. Elle chante au sein d¹un groupe de rock engagé. Elle vibre, s’enivre, découvre l’amour et sa ville de nuit contre la volonté d’Hayet, sa mère, qui connaît la Tunisie et ses interdits.',posterURL:'https://pictures.artify.tn/media/r07wsehw43shedjuick2.jpg?width=200',rating : 2, id : Math.random(), trailer : "https://www.youtube.com/embed/oWX2o9-MZbc?si=qjqIJwFPozmbh-Za"},
  ]
  )

  const [textFilter, setTextFilter] = useState("")
  const [etoileFilter, setEtoileFilter] = useState(0)

  return (
    <div>
      <NavMovies/>

      
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/Movies' element={<Movies setTextFilter={setTextFilter} setEtoileFilter={setEtoileFilter} textFilter={textFilter} etoileFilter={etoileFilter} movies={movies} setMovies={setMovies} />}/>
        <Route path='/MovieDescription/:id' element={<MovieDescription movies={movies}/>}/>
      </Routes>
    
    
      
    </div>
  );
}

export default App;
