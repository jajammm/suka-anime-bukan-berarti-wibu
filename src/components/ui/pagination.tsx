import React from "react";

interface PaginationProps {
    page: number;
    totalPages: number;
    onChange: (page: number) => void;
}

const Pagination: React.FC<PaginationProps> = ({ page, totalPages, onChange }) => {
    return (
        <div className="flex justify-center my-4">
            <div className="join">
                {Array.from({ length: totalPages }, (_, idx) => (
                    <input
                        key={idx}
                        className="join-item btn btn-square"
                        type="radio"
                        name="pagination"
                        aria-label={`Page ${idx + 1}`}
                        checked={page === idx + 1}
                        onChange={() => onChange(idx + 1)}
                    />
                ))}
            </div>
        </div>
    );
};

export default Pagination;
