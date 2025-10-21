import React, { useContext } from "react";
import PageTemplate from "../components/templateMovieListPage";
import { MoviesContext } from "../contexts/moviesContext";
import { useQueries } from "@tanstack/react-query";
import { getMovies } from "../api/tmdb-api";
import { trending } from "../api/tmdb-api";
import Spinner from '../components/spinner';
import { getTrendingMovies } from "../api/tmdb-api";

const TrendingMoviePage = (props) => {
    //const {trending: movieIds } = useContext(MoviesContext);
    const { data } = useQuery({
    queryKey: ['trending'],
    queryFn: getTrendingMovies,
  })

 // if (isPending) {
   // return <Spinner />
  //}

  //if (isError) {
    //return <h1>{error.message}</h1>
  //}
  const favorites = movies.filter(m => m.favorite)
  localStorage.setItem('favorites', JSON.stringify(favorites))
  const addToFavorites = (movieId) => true


  const movies = data.results;
  return (
    <PageTemplate
      title="Trending Movies"
      movies={movies}
      action={(movie) => {
        return (
          <>
            return <AddToFavoritesIcon movie={movie} />
          </>
        );
      }}
    />
  );


};

export default TrendingMoviePage;

