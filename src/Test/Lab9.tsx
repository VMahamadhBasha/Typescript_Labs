export default function Lab9(){
    function move(dir:"up"|"down"|"left"|"right"){
        return `Moving ${dir}`;
    }
    function narrowing(val:string|number){
        if(typeof val === 'string'){
            return val.toUpperCase();
        }
        else{
            return Math.round(val);
        }
    }
    return(
        <>
        <div>    
          <p>Moving up::{move("up")}</p>
        <p>Moving Down::{move("down")}</p>
        <p>Moving left::{move("left")}</p>
        <p>Moving right::{move("right")}</p>
       </div>
        <div>
            <h1>
                Narrowing
            </h1>
            <p>String::{narrowing("hello")}</p>
            <p>Round {narrowing(10.6)}</p>
        </div>
        
        </>
    );
};