import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import AnimeCard from "./ui/card";
import { fetchAnimeList } from "../utils/api";
import Pagination from "./ui/pagination";
import Loading from "./ui/loading";

interface Anime {
    mal_id: number;
    title: string;
    images: {
        jpg: {
            image_url: string;
        };
    };
    synopsis: string;
    genres: { name: string }[];
}

const AnimeList: React.FC = () => {
    const [animeList, setAnimeList] = useState<Anime[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [page, setPage] = useState(1);
    const [search, setSearch] = useState("");
    const [query, setQuery] = useState("");

    useEffect(() => {
        const getAnimeList = async () => {
            try {
                setLoading(true);
                const { data } = await fetchAnimeList(10, page, query);
                setAnimeList(data);
            } catch (err) {
                setError("Gagal mengambil data anime.");
            } finally {
                setLoading(false);
            }
        };
        getAnimeList();
    }, [page, query]);

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        setPage(1);
        setQuery(search);
    };

    if (loading) return <Loading />;
    if (error) return <div className="text-red-500 text-center">{error}</div>;

    return (
        <>
            <form onSubmit={handleSearch} className="flex justify-center my-4">
                <input
                    type="text"
                    className="input input-bordered w-full max-w-xs"
                    placeholder="Cari anime..."
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                />
                <button type="submit" className="btn btn-primary ml-2">Cari</button>
            </form>
            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {animeList.map((anime) => (
                    <Link
                        to={`/anime/${anime.mal_id}`}
                        key={anime.mal_id}
                        className="no-underline text-inherit flex justify-center"
                    >
                        <AnimeCard
                            image={anime.images.jpg.image_url}
                            title={anime.title}
                            synopsis={anime.synopsis}
                            genres={anime.genres.map((g) => g.name)}
                        />
                    </Link>
                ))}
            </div>
            <Pagination page={page} totalPages={5} onChange={setPage} />
        </>
    );
};

export default AnimeList;
