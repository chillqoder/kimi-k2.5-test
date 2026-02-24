class Movie {
  final String id;
  final String title;
  final String originalTitle;
  final int year;
  final String description;
  final List<String> genres;
  final List<String> moods;
  final double rating;
  final int duration;
  final String director;
  final List<String> cast;
  final String poster;
  final String backdrop;
  final String language;
  final List<String> tags;
  final String watchStatus;
  final bool isFavorite;

  Movie({
    required this.id,
    required this.title,
    required this.originalTitle,
    required this.year,
    required this.description,
    required this.genres,
    required this.moods,
    required this.rating,
    required this.duration,
    required this.director,
    required this.cast,
    required this.poster,
    required this.backdrop,
    required this.language,
    required this.tags,
    required this.watchStatus,
    required this.isFavorite,
  });

  factory Movie.fromJson(Map<String, dynamic> json) {
    return Movie(
      id: json['id'],
      title: json['title'],
      originalTitle: json['original_title'],
      year: json['year'],
      description: json['description'],
      genres: List<String>.from(json['genres']),
      moods: List<String>.from(json['moods']),
      rating: json['rating'].toDouble(),
      duration: json['duration'],
      director: json['director'],
      cast: List<String>.from(json['cast']),
      poster: json['poster'],
      backdrop: json['backdrop'],
      language: json['language'],
      tags: List<String>.from(json['tags']),
      watchStatus: json['watch_status'],
      isFavorite: json['is_favorite'],
    );
  }
}
