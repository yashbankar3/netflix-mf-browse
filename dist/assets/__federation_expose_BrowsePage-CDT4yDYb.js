import { importShared } from './__federation_fn_import-0dQhw-m0.js';
import { _ as __federation_method_getRemote, a as __federation_method_wrapDefault, b as api } from './api-L9ni8pX6.js';
import { j as jsxRuntimeExports } from './jsx-runtime-CiViA1EJ.js';

const React = await importShared('react');
const {useState,useEffect,lazy,Suspense} = React;

const {useSearchParams} = await importShared('react-router-dom');
const MovieCard = lazy(() => __federation_method_getRemote("shared_ui" , "./MovieCard").then(module=>__federation_method_wrapDefault(module, true)));
const Input = lazy(() => __federation_method_getRemote("shared_ui" , "./Input").then(module=>__federation_method_wrapDefault(module, true)));
const Loader = lazy(() => __federation_method_getRemote("shared_ui" , "./Loader").then(module=>__federation_method_wrapDefault(module, true)));
const BrowsePage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get("q") || "";
  const [query, setQuery] = useState(initialQuery);
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [debouncedQuery, setDebouncedQuery] = useState(initialQuery);
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(query);
    }, 500);
    return () => clearTimeout(timer);
  }, [query]);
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
        console.error("Search error:", error);
      } finally {
        setLoading(false);
      }
    };
    search();
  }, [debouncedQuery, setSearchParams]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-netflix-black px-4 md:px-12 pt-24 pb-12", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-xl mx-auto mb-12", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Suspense, { fallback: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-12 bg-netflix-gray animate-pulse rounded" }), children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      Input,
      {
        type: "text",
        placeholder: "Search titles, people, genres",
        value: query,
        onChange: (e) => setQuery(e.target.value),
        className: "bg-black border border-white"
      }
    ) }) }),
    loading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-center mt-20", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Suspense, { fallback: null, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Loader, { size: "lg" }) }) }) : /* @__PURE__ */ jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children: debouncedQuery && movies.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center text-netflix-lightGray mt-20", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xl", children: [
        'Your search for "',
        debouncedQuery,
        '" did not have any matches.'
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm", children: "Suggestions:" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { className: "mt-2 text-sm list-disc list-inside", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "Try different keywords" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "Looking for a movie or TV show?" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "Try using a movie title, actor name, or director" })
      ] })
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-x-4 gap-y-8", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Suspense, { fallback: null, children: movies.map((movie) => /* @__PURE__ */ jsxRuntimeExports.jsx(MovieCard, { movie }, movie.id)) }) }) })
  ] });
};

export { BrowsePage as default };
