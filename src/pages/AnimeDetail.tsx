import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { fetchAnimeDetail } from "../utils/api";

interface AnimeDetailData {
    mal_id: number;
    title: string;
    images: {
        jpg: {
            image_url: string;
        };
    };
    synopsis: string;
    score: number;
    episodes: number;
    status: string;
}

const AnimeDetail: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const [anime, setAnime] = useState<AnimeDetailData | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const getAnimeDetail = async () => {
            try {
                setLoading(true);
                const data = await fetchAnimeDetail(id!);
                setAnime(data);
            } catch (err) {
                setError("Gagal mengambil detail anime.");
            } finally {
                setLoading(false);
            }
        };
        getAnimeDetail();
    }, [id]);

    if (loading) return <div className="text-center">Loading...</div>;
    if (error) return <div className="text-red-500 text-center">{error}</div>;
    if (!anime) return null;

    return (
        <div className="max-w-xl w-full mx-auto bg-white rounded shadow p-4 sm:p-6 mt-6 flex flex-col items-center">
            <button
                className="btn btn-primary mb-4 self-start"
                onClick={() => navigate(-1)}
            >
                Kembali
            </button>
            <img src={anime.images.jpg.image_url} alt={anime.title} className="w-40 h-60 sm:w-48 sm:h-72 object-cover mb-4 rounded" />
            <h2 className="text-xl sm:text-2xl font-bold mb-2 text-center break-words">{anime.title}</h2>
            <p className="text-gray-700 mb-2 text-center text-sm sm:text-base break-words">{anime.synopsis}</p>
            <div className="flex flex-col sm:flex-row justify-center gap-2 sm:gap-4 mt-4 w-full">
                <span className="font-semibold text-center">Score: {anime.score ?? '-'}</span>
                <span className="font-semibold text-center">Episodes: {anime.episodes ?? '-'}</span>
                <span className="font-semibold text-center">Status: {anime.status}</span>
            </div>
        </div>
    );
};

export default AnimeDetail;
