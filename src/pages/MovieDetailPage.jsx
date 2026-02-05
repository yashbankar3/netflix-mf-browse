import React, { useEffect, useState, lazy, Suspense } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import ReactPlayer from 'react-player/youtube';
import { api } from '../services/api';

const Button = lazy(() => import('shared_ui/Button'));
const Loader = lazy(() => import('shared_ui/Loader'));
const MovieCard = lazy(() => import('shared_ui/MovieCard'));

const MovieDetailPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [movie, setMovie] = useState(null);
    const [loading, setLoading] = useState(true);
    const [trailer, setTrailer] = useState('');
    const [showTrailer, setShowTrailer] = useState(false);

    useEffect(() => {
        const fetchMovie = async () => {
            setLoading(true);
            try {
                const data = await api.getMovieDetails(id);
                setMovie(data);

                // Find trailer
                const trailerVid = data.videos?.results?.find(
                    (vid) => vid.site === 'YouTube' && vid.type === 'Trailer'
                );
                setTrailer(trailerVid ? trailerVid.key : '');
            } catch (error) {
                console.error('Error fetching movie details:', error);
            } finally {
                setLoading(false);
            }
        };

        if (id) {
            fetchMovie();
            window.scrollTo(0, 0);
        }
    }, [id]);

    if (loading) {
        return (
            <div className="min-h-screen bg-netflix-black flex items-center justify-center">
                <Suspense fallback={null}>
                    <Loader size="lg" />
                </Suspense>
            </div>
        );
    }

    if (!movie) return null;

    return (
        <div className="min-h-screen bg-netflix-black text-white pb-20">
            {/* Hero / Trailer Section */}
            <div className="relative h-[60vh] md:h-[80vh] w-full">
                {showTrailer && trailer ? (
                    <div className="absolute inset-0 z-20 bg-black">
                        <ReactPlayer
                            url={`https://www.youtube.com/watch?v=${trailer}`}
                            width="100%"
                            height="100%"
                            playing={true}
                            controls={true}
                            onEnded={() => setShowTrailer(false)}
                        />
                        <button
                            onClick={() => setShowTrailer(false)}
                            className="absolute top-4 right-4 z-30 bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-80"
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>
                ) : (
                    <>
                        <div className="absolute inset-0">
                            <img
                                src={`https://image.tmdb.org/t/p/original${movie.backdrop_path}`}
                                alt={movie.title}
                                className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-netflix-black via-transparent to-transparent" />
                        </div>

                        <div className="absolute bottom-0 left-0 p-4 md:p-12 w-full md:w-2/3 space-y-4">
                            <h1 className="text-4xl md:text-6xl font-bold drop-shadow-lg">
                                {movie.title}
                            </h1>

                            <div className="flex items-center space-x-4 text-sm md:text-base text-gray-300">
                                <span className="text-green-500 font-bold">
                                    {(movie.vote_average * 10).toFixed(0)}% Match
                                </span>
                                <span>{new Date(movie.release_date).getFullYear()}</span>
                                <span className="border border-gray-500 px-1 rounded text-xs">HD</span>
                            </div>

                            <p className="text-lg drop-shadow-md line-clamp-3">
                                {movie.overview}
                            </p>

                            <div className="flex space-x-4 pt-4">
                                <Suspense fallback={null}>
                                    <Button
                                        variant="primary"
                                        size="lg"
                                        className="flex items-center space-x-2"
                                        onClick={() => navigate(`/watch/${movie.id}`)}
                                    >
                                        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                                            <path d="M8 5v14l11-7z" />
                                        </svg>
                                        <span>Play</span>
                                    </Button>

                                    {trailer && (
                                        <Button
                                            variant="secondary"
                                            size="lg"
                                            className="flex items-center space-x-2"
                                            onClick={() => setShowTrailer(true)}
                                        >
                                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                            </svg>
                                            <span>Trailer</span>
                                        </Button>
                                    )}
                                </Suspense>
                            </div>
                        </div>
                    </>
                )}
            </div>

            {/* Details Grid */}
            <div className="px-4 md:px-12 py-8 grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="md:col-span-2 space-y-8">
                    {/* Similar Movies */}
                    {movie.similar?.results?.length > 0 && (
                        <div>
                            <h2 className="text-2xl font-bold mb-4">More Like This</h2>
                            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                                <Suspense fallback={null}>
                                    {movie.similar.results.slice(0, 6).map((simMovie) => (
                                        <MovieCard key={simMovie.id} movie={simMovie} />
                                    ))}
                                </Suspense>
                            </div>
                        </div>
                    )}
                </div>

                <div className="space-y-6 text-sm text-gray-400">
                    <div>
                        <span className="block text-gray-500 mb-1">Genres:</span>
                        <div className="flex flex-wrap gap-2">
                            {movie.genres?.map(g => g.name).join(', ')}
                        </div>
                    </div>
                    <div>
                        <span className="block text-gray-500 mb-1">Cast:</span>
                        <p className="line-clamp-3">
                            {movie.credits?.cast?.slice(0, 5).map(c => c.name).join(', ')}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MovieDetailPage;
