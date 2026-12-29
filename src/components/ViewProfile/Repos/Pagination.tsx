import React, { FC } from 'react';
import INITIAL_PAGE from '../../../constants/ViewProfile/repos';
import getPageItems, { ELLIPSIS } from '../../../helpers/pageItems';
import './pagination.css';

interface PaginationProps {
    pageCount: number;
    currentPage: number;
    onPageChange: (page: number) => void;
}

const Pagination: FC<PaginationProps> = ({ pageCount, currentPage, onPageChange }) => {
    const renderStep = (label: string, icon: string, page: number, disabled: boolean) => (
        <button
            type="button"
            className="pagination__button"
            aria-label={label}
            disabled={disabled}
            onClick={() => onPageChange(page)}
        >
            <i className={`fa ${icon}`} />
        </button>
    );

    return (
        <nav className="pagination" aria-label="Repository pages">
            {renderStep('Previous page', 'fa-angle-left', currentPage - 1, currentPage === INITIAL_PAGE)}
            <div className="pagination__numbers">
                {getPageItems(currentPage, pageCount).map((item, index, items) =>
                    item === ELLIPSIS ? (
                        <span key={`gap-after-${items[index - 1]}`} className="pagination__ellipsis">
                            {ELLIPSIS}
                        </span>
                    ) : (
                        <button
                            type="button"
                            key={item}
                            className="pagination__button"
                            aria-current={currentPage === item ? 'page' : undefined}
                            onClick={() => onPageChange(item)}
                        >
                            {item}
                        </button>
                    )
                )}
            </div>
            <span className="pagination__status">{`Page ${currentPage} of ${pageCount}`}</span>
            {renderStep('Next page', 'fa-angle-right', currentPage + 1, currentPage === pageCount)}
        </nav>
    );
};

export default Pagination;
