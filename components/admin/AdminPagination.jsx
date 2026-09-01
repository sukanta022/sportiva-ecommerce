"use client";

import {
    LeftOutlined,
    RightOutlined,
} from "@ant-design/icons";

export default function AdminPagination({
    currentPage,
    totalItems,
    itemsPerPage = 8,
    onPageChange,
}) {
    const totalPages = Math.ceil(
        totalItems / itemsPerPage
    );

    if (totalPages <= 1) {
        return null;
    }

    const getPageNumbers = () => {
        const pages = [];

        if (totalPages <= 5) {
            for (let i = 1; i <= totalPages; i++) {
                pages.push(i);
            }

            return pages;
        }

        pages.push(1);

        if (currentPage > 3) {
            pages.push("...");
        }

        const start = Math.max(2, currentPage - 1);
        const end = Math.min(
            totalPages - 1,
            currentPage + 1
        );

        for (let i = start; i <= end; i++) {
            pages.push(i);
        }

        if (currentPage < totalPages - 2) {
            pages.push("...");
        }

        pages.push(totalPages);

        return pages;
    };

    return (
        <div className="flex flex-col items-center justify-between gap-4 border-t border-neutral-100 px-5 py-4 sm:flex-row">

            <p className="text-xs font-medium text-neutral-500">
                Showing{" "}
                <span className="font-bold text-neutral-950">
                    {Math.min(
                        (currentPage - 1) * itemsPerPage + 1,
                        totalItems
                    )}
                </span>{" "}
                to{" "}
                <span className="font-bold text-neutral-950">
                    {Math.min(
                        currentPage * itemsPerPage,
                        totalItems
                    )}
                </span>{" "}
                of{" "}
                <span className="font-bold text-neutral-950">
                    {totalItems}
                </span>{" "}
                results
            </p>

            <div className="flex items-center gap-1">

                <button
                    type="button"
                    disabled={currentPage === 1}
                    onClick={() =>
                        onPageChange(currentPage - 1)
                    }
                    className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-neutral-200 text-neutral-500 transition-all hover:bg-neutral-100 hover:text-neutral-950 disabled:cursor-not-allowed disabled:opacity-40"
                    aria-label="Previous page"
                >
                    <LeftOutlined className="text-xs" />
                </button>

                {getPageNumbers().map((page, index) =>
                    page === "..." ? (
                        <span
                            key={`dots-${index}`}
                            className="flex h-9 w-9 items-center justify-center text-sm font-bold text-neutral-400"
                        >
                            ...
                        </span>
                    ) : (
                        <button
                            key={page}
                            type="button"
                            onClick={() => onPageChange(page)}
                            className={`flex h-9 min-w-9 cursor-pointer items-center justify-center rounded-lg px-2 text-sm font-bold transition-all ${currentPage === page
                                    ? "bg-green-500 text-neutral-950 shadow-sm"
                                    : "text-neutral-500 hover:bg-neutral-100 hover:text-neutral-950"
                                }`}
                        >
                            {page}
                        </button>
                    )
                )}

                <button
                    type="button"
                    disabled={
                        currentPage === totalPages
                    }
                    onClick={() =>
                        onPageChange(currentPage + 1)
                    }
                    className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-neutral-200 text-neutral-500 transition-all hover:bg-neutral-100 hover:text-neutral-950 disabled:cursor-not-allowed disabled:opacity-40"
                    aria-label="Next page"
                >
                    <RightOutlined className="text-xs" />
                </button>

            </div>
        </div>
    );
}