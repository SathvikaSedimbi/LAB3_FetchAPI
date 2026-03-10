import React from "react";

function SkeletonLoad(){
    return(
        <div className="skeleton-container">
            <p className="loading-text">Loading...   89%</p>
            <div className="loading-bar">
                <div className="loading-block block-dark"></div>
                <div className="loading-block block-light"></div>
                <div className="loading-block block-dark"></div>
                <div className="loading-block block-light"></div>
                <div className="loading-block block-dark"></div>
                <div className="loading-block block-light"></div>
                <div className="loading-block block-dark"></div>
            </div>
        </div>
    );
}

export default SkeletonLoad;