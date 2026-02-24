import 'dart:convert';
import 'package:flutter/services.dart';
import '../models/movie.dart';

class MovieService {
  static Future<List<Movie>> loadMovies() async {
    final String response = await rootBundle.loadString(
      'assets/data/movies.json',
    );
    final List<dynamic> data = json.decode(response);
    return data.map((json) => Movie.fromJson(json)).toList();
  }

  static List<Movie> getTrendingMovies(List<Movie> movies) {
    return movies.where((m) => m.rating >= 8.0).take(5).toList();
  }

  static List<Movie> getNewReleases(List<Movie> movies) {
    return movies.where((m) => m.year >= 2020).take(10).toList();
  }

  static List<Movie> getMoviesByGenre(List<Movie> movies, String genre) {
    return movies.where((m) => m.genres.contains(genre)).toList();
  }
}
