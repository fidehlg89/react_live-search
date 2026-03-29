import React, { useState, useRef, useCallback } from "react";
import "../Search.css";
import axios from "axios";
import Loader from "../loader.gif";
import PageNavigation from "./PageNavigation";

const Search = () => {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [totalResults, setTotalResults] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [currentPageNo, setCurrentPageNo] = useState(0);

  const cancelToken = useRef(null);

  const getPageCount = (total, denominator) => {
    const divisible = 0 === total % denominator;
    const valueToBeAdded = divisible ? 0 : 1;
    return Math.floor(total / denominator) + valueToBeAdded;
  };

  const fetchSearchResults = useCallback((updatedPageNo = "", query) => {
    const pageNumber = updatedPageNo ? `&page=${updatedPageNo}` : "";
    const searchUrl = `https://pixabay.com/api/?key=30320819-629119945de89b15700d2939e&q=${query}${pageNumber}`;

    if (cancelToken.current) {
      cancelToken.current.cancel();
    }

    cancelToken.current = axios.CancelToken.source();

    axios
      .get(searchUrl, {
        cancelToken: cancelToken.current.token,
      })
      .then((res) => {
        const total = res.data.total;
        const totalPagesCount = getPageCount(total, 20);
        const resultNotFoundMsg = !res.data.hits.length
          ? "There are no more search results. Please try a new search"
          : "";
        
        setResults(res.data.hits);
        setMessage(resultNotFoundMsg);
        setTotalResults(total);
        setTotalPages(totalPagesCount);
        setCurrentPageNo(updatedPageNo);
        setLoading(false);
      })
      .catch((error) => {
        if (!axios.isCancel(error)) {
          setLoading(false);
          setMessage("Failed to fetch the data. Please check network");
        }
      });
  }, []);

  const handleOnInputChange = (event) => {
    const query = event.target.value;
    setQuery(query);

    if (!query) {
      setResults([]);
      setMessage("");
      setTotalPages(0);
      setTotalResults(0);
      setLoading(false);
    } else {
      setLoading(true);
      setMessage("");
      fetchSearchResults(1, query);
    }
  };

  const handlePageClick = (type, event) => {
    event.preventDefault();
    const updatePageNo =
      "prev" === type
        ? currentPageNo - 1
        : currentPageNo + 1;

    if (!loading) {
      setLoading(true);
      setMessage("");
      fetchSearchResults(updatePageNo, query);
    }
  };

  const renderSearchResults = () => {
    if (results && results.length) {
      return (
        <div className="results-container">
          {results.map((result) => {
            return (
              <a
                key={result.id}
                href={result.previewURL}
                target="_blank"
                rel="noopener noreferrer"
                className="result-item"
              >
                <h6 className="image-username">{result.user}</h6>
                <div className="image-wrapper">
                  <img
                    className="image"
                    src={result.previewURL}
                    alt={`${result.user} image`}
                  />
                </div>
              </a>
            );
          })}
        </div>
      );
    }
    return null;
  };

  const showPrevLink = 1 < currentPageNo;
  const showNextLink = totalPages > currentPageNo;

  return (
    <div className="container">
      {/*	Heading*/}
      <h2 className="heading">
        Live Search Images from PixaBay: React Application
      </h2>
      {/* Search Input*/}
      <label className="search-label" htmlFor="search-input">
        <input
          type="text"
          name="query"
          value={query}
          id="search-input"
          placeholder="Search..."
          onChange={handleOnInputChange}
        />
        <i className="fa fa-search search-icon" aria-hidden="true" />
      </label>

      {/*	Error Message*/}
      {message && <p className="message">{message}</p>}

      {/*	Loader*/}
      <img
        src={Loader}
        className={`search-loading ${loading ? "show" : "hide"}`}
        alt="loader"
      />

      {/*Navigation Top*/}
      <PageNavigation
        loading={loading}
        showPrevLink={showPrevLink}
        showNextLink={showNextLink}
        handlePrevClick={(event) => handlePageClick("prev", event)}
        handleNextClick={(event) => handlePageClick("next", event)}
      />

      {/*	Result*/}
      {renderSearchResults()}

      {/*Navigation Bottom*/}
      <PageNavigation
        loading={loading}
        showPrevLink={showPrevLink}
        showNextLink={showNextLink}
        handlePrevClick={(event) => handlePageClick("prev", event)}
        handleNextClick={(event) => handlePageClick("next", event)}
      />
    </div>
  );
};

export default Search;
