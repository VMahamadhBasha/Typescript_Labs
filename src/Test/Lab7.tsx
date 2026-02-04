export default function Lab7(){
 const greetuser= (name:string,title?:string)=>{
    if(title){
        return `Hello ,${title} ${name}`;
    }
    return `Hello,${name}`;
    
}
return(
    <><div>
        <p>{greetuser("basha","Mr.")}</p>
    </div>
    
    </>
)
}