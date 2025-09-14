import React from "react";

interface AnimeCardProps {
    image: string;
    title: string;
    synopsis: string;
    genres: string[];
    href?: string;
}

const AnimeCard: React.FC<AnimeCardProps> = ({ image, title, synopsis, genres, href }) => {
    // Batasi title maksimal 3 kata
    const titleWords = title.split(' ');
    const shortTitle = titleWords.length > 3 ? titleWords.slice(0, 3).join(' ') + '...' : title;

    // Batasi synopsis maksimal 50 kata
    const synopsisWords = synopsis.split(' ');
    const shortSynopsis = synopsisWords.length > 50 ? synopsisWords.slice(0, 50).join(' ') + '...' : synopsis;

    const cardContent = (
        <div className="card bg-base-100 w-full shadow-sm hover:shadow-lg transition">
            <figure className="w-full flex justify-center items-center">
                <img src={image} alt={title} className="w-full h-48 object-cover rounded mt-4" />
            </figure>
            <div className="card-body">
                <h2 className="card-title text-lg justify-center">{shortTitle}</h2>
                <p className="text-sm text-gray-600 line-clamp-3 text-center">{shortSynopsis}</p>
                <div className="card-actions justify-center flex-wrap mt-2">
                    {genres.map((genre) => (
                        <div key={genre} className="badge badge-primary mx-1 my-1">{genre}</div>
                    ))}
                </div>
            </div>
        </div>
    );

    if (href) {
        return (
            <a href={href} className="no-underline text-inherit">{cardContent}</a>
        );
    }
    return cardContent;
};

export default AnimeCard;
