import React, { useState, useEffect, lazy, Suspense } from 'react';
import { useSearchParams } from 'react-router-dom';
import { api } from '../services/api';

const MovieCard = lazy(() => import('shared_ui/MovieCard'));
const Input = lazy(() => import('shared_ui/Input'));
const Loader = lazy(() => import('shared_ui/Loader'));

const BrowsePage = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const initialQuery = searchParams.get('q') || '';

    const [query, setQuery] = useState(initialQuery);
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(false);
    const [debouncedQuery, setDebouncedQuery] = useState(initialQuery);

    // Debounce search input
    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedQuery(query);
        }, 500);

        return () => clearTimeout(timer);
    }, [query]);

    // Perform search
    useEffect(() => {
        const search = async () => {
            if (!debouncedQuery.trim()) {
                setMovies([]);
                setSearchParams({});
                return;
            }

            setLoading(true);
            setSearchParams({ q: debouncedQuery });

            try {
                const results = await api.searchMovies(debouncedQuery);
                setMovies(results);
            } catch (error) {
                console.error('Search error:', error);
            } finally {
                setLoading(false);
            }
        };

        search();
    }, [debouncedQuery, setSearchParams]);

    return (
        <div className="min-h-screen bg-netflix-black px-4 md:px-12 pt-24 pb-12">
            <div className="max-w-xl mx-auto mb-12">
                <Suspense fallback={<div className="h-12 bg-netflix-gray animate-pulse rounded" />}>
                    <Input
                        type="text"
                        placeholder="Search titles, people, genres"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        className="bg-black border border-white"
                    />
                </Suspense>
            </div>

            {loading ? (
                <div className="flex justify-center mt-20">
                    <Suspense fallback={null}>
                        <Loader size="lg" />
                    </Suspense>
                </div>
            ) : (
                <>
                    {debouncedQuery && movies.length === 0 ? (
                        <div className="text-center text-netflix-lightGray mt-20">
                            <p className="text-xl">Your search for "{debouncedQuery}" did not have any matches.</p>
                            <p className="mt-2 text-sm">Suggestions:</p>
                            <ul className="mt-2 text-sm list-disc list-inside">
                                <li>Try different keywords</li>
                                <li>Looking for a movie or TV show?</li>
                                <li>Try using a movie title, actor name, or director</li>
                            </ul>
                        </div>
                    ) : (
                        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-x-4 gap-y-8">
                            <Suspense fallback={null}>
                                {movies.map((movie) => (
                                    <MovieCard key={movie.id} movie={movie} />
                                ))}
                            </Suspense>
                        </div>
                    )}
                </>
            )}
        </div>
    );
};

export default BrowsePage;
