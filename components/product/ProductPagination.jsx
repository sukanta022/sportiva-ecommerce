"use client";

import {LeftOutlined, RightOutlined} from "@ant-design/icons";

export default function ProductPagination({
    currentPage,
    totalPages,
    onPageChange,
}) {
    if (totalPages <= 1) {
        return null;
    }

    const pages = Array.from(
        { length: totalPages },
        (_, index) => index + 1
    );

    return (
        <nav
            aria-label="Product pagination"
            className="mt-12 flex items-center justify-center"
        >
            <div className="flex items-center gap-2">

                {/* Previous */}
                <button
                    type="button"
                    disabled={currentPage === 1}
                    onClick={() => onPageChange(currentPage - 1)}
                    className="flex h-10 items-center gap-2 rounded-xl border border-neutral-200 bg-white px-4 text-sm font-semibold text-neutral-700 transition hover:border-neutral-950 hover:text-neutral-950 disabled:cursor-not-allowed disabled:opacity-40"
                >
                    <LeftOutlined />
                    <span className="hidden sm:inline">
                        Previous
                    </span>
                </button>

                {/* Page Numbers */}
                <div className="flex items-center gap-1">
                    {pages.map((page) => (
                        <button
                            key={page}
                            type="button"
                            onClick={() => onPageChange(page)}
                            className={`h-10 min-w-10 rounded-xl px-3 text-sm font-semibold transition ${currentPage === page
                                    ? "bg-neutral-950 text-white"
                                    : "text-neutral-600 hover:bg-neutral-100 hover:text-neutral-950"
                                }`}
                        >
                            {page}
                        </button>
                    ))}
                </div>

                {/* Next */}
                <button
                    type="button"
                    disabled={currentPage === totalPages}
                    onClick={() => onPageChange(currentPage + 1)}
                    className="flex h-10 items-center gap-2 rounded-xl border border-neutral-200 bg-white px-4 text-sm font-semibold text-neutral-700 transition hover:border-neutral-950 hover:text-neutral-950 disabled:cursor-not-allowed disabled:opacity-40"
                >
                    <span className="hidden sm:inline">
                        Next
                    </span>
                    <RightOutlined />
                </button>

            </div>
        </nav>
    );
}