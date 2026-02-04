import React from 'react';

type Point = {
    x: number;
    y: number;
};

function printPoint(p: Point): void {
    console.log("X value: " + p.x);
    console.log("Y value: " + p.y);
}

export default function Lab8(){
    const myPoint: Point = { x: 10, y: 20 };
    
    printPoint(myPoint);

    return(
        <>
            <h2>Type Alias: Point</h2>
            <p>Point Object: X = {myPoint.x}, Y = {myPoint.y}</p>
            <button onClick={() => printPoint(myPoint)}>
                Log Point to Console
            </button>
        </>
    );
};