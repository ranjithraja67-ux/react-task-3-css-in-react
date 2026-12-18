import React from 'react';
import "./task3.css";
const Task3 = () => {
    const pricecard = {
        height: "400px",
        width: "300px",
        border: "1px solid balck",
        padding: "5px",
        backgroundColor: "bisque",
        textAlign: "center"
    }
    return (

        <div style={pricecard}>

            <div >
                <h1 style={{ color: "red", fontStyle: "italic" }}>Christmas Offer</h1>
                <h2 style={{ color: "blue", fontStyle: "italic" }}>20 rupess each</h2>
                <ul style={{ textDecoration: "underline", color: "blue" }}>
                    <li>Limited Offer</li>
                    <li>Best Quality</li>
                    <li>Hurry-Up</li>
                </ul>

            </div>
            <button className='buy-btn'>Buy Now</button>

        </div>

    );
}

export default Task3;
