import { MovieResult, TvResult } from '@/type';
import { api } from '@lib/api';

export async function getByName(name: string, type: string) {
   try {
      const { data } = await api.get<{ results: (MovieResult | TvResult)[] }>('/api/tmdb/search/multi', {
         params: { query: name },
      });
      return type === 'multi' ? data.results : data.results.filter((result) => result.media_type === type);
   } catch (err) {
      console.error(err);
      return [];
   }
}

export async function getTrending() {
   try {
      const { data } = await api.get<{ results: (MovieResult | TvResult)[] }>('/api/tmdb/trending/all/day');
      return data.results;
   } catch (err) {
      console.error(err);
      return [];
   }
}

export async function getMovieByPopularity() {
   try {
      const { data } = await api.get<{ results: MovieResult[] }>('/api/tmdb/movie/popular');
      const movies = data.results.map((movie) => ({
         ...movie,
         media_type: 'movie',
      }));
      return movies;
   } catch (err) {
      console.error(err);
      return [];
   }
}

export async function getTvByPopularity() {
   try {
      const { data } = await api.get<{ results: TvResult[] }>('/api/tmdb/tv/popular');
      const tvShows = data.results.map((tvShow) => ({
         ...tvShow,
         media_type: 'tv',
      }));
      return tvShows;
   } catch (err) {
      console.error(err);
      return [];
   }
}

export async function findById(id: number, mediaType: string) {
   try {
      const { data } = await api.get(`/api/tmdb/${encodeURIComponent(mediaType)}/${id}`);
      const mediaWithAddedType = {
         ...data,
         media_type: mediaType,
      };
      return mediaWithAddedType;
   } catch (err) {
      console.error(err);
      return null;
   }
}

export async function getCasting(id: number, type: string) {
   try {
      const { data } = await api.get(`/api/tmdb/${encodeURIComponent(type)}/${id}/credits`);
      return data;
   } catch (err) {
      return console.error(err);
   }
}

export async function getMovieTrailer(id: number) {
   try {
      const { data } = await api.get(`/api/tmdb/movie/${id}/videos`);
      return data;
   } catch (err) {
      return console.error(err);
   }
}
