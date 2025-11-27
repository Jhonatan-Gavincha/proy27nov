import "./estilo.css"
function Nuevo(props){
    return(
        <div>
            <h1>{props.tit}</h1>
            <h1>Hola{props.nom}</h1>
        </div>
    );
}
export default Nuevo;