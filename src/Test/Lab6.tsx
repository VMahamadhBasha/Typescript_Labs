export default function Lab6(){
    //lab 6 task 1
    function calsquare(a:number){
        return a*a;
    }
    //lab 6 task 2
    function even(a:number){
        return a%2==0;
    }
    return(
        <>
        <div>
            <p>Square of 5:{calsquare(5)}</p>
            <p>is Even 10:{even(11)? "yes":"No"}</p>
        </div>
        
        </>
    );
};