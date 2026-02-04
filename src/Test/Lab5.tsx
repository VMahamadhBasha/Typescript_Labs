import React, { useState } from 'react';

function Lab5(){
    const greetuser = (name: string, title = 'Mr./Ms.') => {
        return `Hello ${title} ${name}`;
    }

    const [a, seta] = useState<string>('');
    const [b, setb] = useState<string>('');
    const [result, setresult] = useState<number | null>(null);

    const addition = (x: number, y: number) => x + y;

    const Add = () => {
        const numA = Number(a) || 0;
        const numB = Number(b) || 0;
        setresult(addition(numA, numB));
    };

    return(
        <>
            <div>{greetuser('Basha')}</div>
            <div>
                <input
                    type='number'
                    value={a}
                    onChange={e => seta(e.target.value)}
                    placeholder='enter a value'
                />
                <input
                    type='number'
                    value={b}
                    onChange={e => setb(e.target.value)}
                    placeholder='enter a value'
                />
                <button type='button' onClick={Add}>Add</button>
                {result !== null && <div>Result: {result}</div>}
            </div>
        </>
    );
};
export default Lab5;
