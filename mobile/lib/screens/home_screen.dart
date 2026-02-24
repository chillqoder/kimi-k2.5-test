import 'package:flutter/material.dart';
import '../models/movie.dart';
import '../services/movie_service.dart';
import '../theme/app_theme.dart';
import '../widgets/movie_card.dart';
import '../widgets/featured_movie.dart';
import '../widgets/category_chip.dart';
import '../widgets/skeleton_loader.dart';

class HomeScreen extends StatefulWidget {
  const HomeScreen({super.key});

  @override
  State<HomeScreen> createState() => _HomeScreenState();
}

class _HomeScreenState extends State<HomeScreen>
    with SingleTickerProviderStateMixin {
  late Future<List<Movie>> _moviesFuture;
  late TabController _tabController;
  int _selectedCategory = 0;

  final List<String> _categories = [
    'All',
    'Action',
    'Drama',
    'Sci-Fi',
    'Comedy',
    'Horror',
  ];

  @override
  void initState() {
    super.initState();
    _moviesFuture = MovieService.loadMovies();
    _tabController = TabController(length: 3, vsync: this);
  }

  @override
  void dispose() {
    _tabController.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: AppTheme.backgroundColor,
      body: SafeArea(
        child: FutureBuilder<List<Movie>>(
          future: _moviesFuture,
          builder: (context, snapshot) {
            if (snapshot.connectionState == ConnectionState.waiting) {
              return const SkeletonLoader();
            }

            if (snapshot.hasError) {
              return Center(
                child: Text(
                  'Error loading movies',
                  style: Theme.of(context).textTheme.bodyLarge,
                ),
              );
            }

            final movies = snapshot.data ?? [];
            final featuredMovies = MovieService.getTrendingMovies(movies);
            final newReleases = MovieService.getNewReleases(movies);

            return CustomScrollView(
              physics: const BouncingScrollPhysics(),
              slivers: [
                _buildAppBar(),
                SliverToBoxAdapter(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      const SizedBox(height: 16),
                      _buildCategoryChips(),
                      const SizedBox(height: 24),
                      _buildSectionTitle('Trending Now'),
                      const SizedBox(height: 16),
                      _buildFeaturedMovies(featuredMovies),
                      const SizedBox(height: 32),
                      _buildSectionTitle('New Releases'),
                      const SizedBox(height: 16),
                      _buildHorizontalMovieList(newReleases),
                      const SizedBox(height: 32),
                      _buildSectionTitle('Recommended for You'),
                      const SizedBox(height: 16),
                      _buildHorizontalMovieList(movies.take(8).toList()),
                      const SizedBox(height: 32),
                      _buildSectionTitle('Popular in Sci-Fi'),
                      const SizedBox(height: 16),
                      _buildHorizontalMovieList(
                        MovieService.getMoviesByGenre(
                          movies,
                          'sci-fi',
                        ).take(6).toList(),
                      ),
                      const SizedBox(height: 100),
                    ],
                  ),
                ),
              ],
            );
          },
        ),
      ),
    );
  }

  Widget _buildAppBar() {
    return SliverToBoxAdapter(
      child: Padding(
        padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 16),
        child: Row(
          mainAxisAlignment: MainAxisAlignment.spaceBetween,
          children: [
            Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  'Good Evening',
                  style: Theme.of(context).textTheme.bodyMedium?.copyWith(
                    color: AppTheme.textSecondary,
                  ),
                ),
                const SizedBox(height: 4),
                Text(
                  'Discover Movies',
                  style: Theme.of(context).textTheme.displaySmall,
                ),
              ],
            ),
            Row(
              children: [
                _buildIconButton(Icons.search_rounded),
                const SizedBox(width: 12),
                _buildNotificationButton(),
              ],
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildIconButton(IconData icon) {
    return Container(
      padding: const EdgeInsets.all(12),
      decoration: BoxDecoration(
        color: AppTheme.surfaceColor,
        borderRadius: BorderRadius.circular(14),
      ),
      child: Icon(icon, color: AppTheme.textPrimary, size: 22),
    );
  }

  Widget _buildNotificationButton() {
    return Stack(
      children: [
        Container(
          padding: const EdgeInsets.all(12),
          decoration: BoxDecoration(
            color: AppTheme.surfaceColor,
            borderRadius: BorderRadius.circular(14),
          ),
          child: Icon(
            Icons.notifications_outlined,
            color: AppTheme.textPrimary,
            size: 22,
          ),
        ),
        Positioned(
          right: 8,
          top: 8,
          child: Container(
            width: 8,
            height: 8,
            decoration: const BoxDecoration(
              color: AppTheme.primaryColor,
              shape: BoxShape.circle,
            ),
          ),
        ),
      ],
    );
  }

  Widget _buildCategoryChips() {
    return SizedBox(
      height: 44,
      child: ListView.builder(
        scrollDirection: Axis.horizontal,
        physics: const BouncingScrollPhysics(),
        padding: const EdgeInsets.symmetric(horizontal: 20),
        itemCount: _categories.length,
        itemBuilder: (context, index) {
          return Padding(
            padding: const EdgeInsets.only(right: 10),
            child: CategoryChip(
              label: _categories[index],
              isSelected: _selectedCategory == index,
              onTap: () {
                setState(() {
                  _selectedCategory = index;
                });
              },
            ),
          );
        },
      ),
    );
  }

  Widget _buildSectionTitle(String title) {
    return Padding(
      padding: const EdgeInsets.symmetric(horizontal: 20),
      child: Row(
        mainAxisAlignment: MainAxisAlignment.spaceBetween,
        children: [
          Text(title, style: Theme.of(context).textTheme.headlineSmall),
          TextButton(onPressed: () {}, child: const Text('See All')),
        ],
      ),
    );
  }

  Widget _buildFeaturedMovies(List<Movie> movies) {
    return SizedBox(
      height: 420,
      child: PageView.builder(
        controller: PageController(viewportFraction: 0.88),
        physics: const BouncingScrollPhysics(),
        itemCount: movies.length,
        itemBuilder: (context, index) {
          return Padding(
            padding: const EdgeInsets.symmetric(horizontal: 8),
            child: FeaturedMovie(movie: movies[index]),
          );
        },
      ),
    );
  }

  Widget _buildHorizontalMovieList(List<Movie> movies) {
    return SizedBox(
      height: 220,
      child: ListView.builder(
        scrollDirection: Axis.horizontal,
        physics: const BouncingScrollPhysics(),
        padding: const EdgeInsets.symmetric(horizontal: 20),
        itemCount: movies.length,
        itemBuilder: (context, index) {
          return Padding(
            padding: const EdgeInsets.only(right: 16),
            child: MovieCard(movie: movies[index]),
          );
        },
      ),
    );
  }
}
