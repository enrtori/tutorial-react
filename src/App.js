import {userState, useState} from 'react';


function Square({value , onShapeClick}){
  /*function handleClick(){
    setValue('X');
  }*/
  return (
  <button className="square" onClick={onShapeClick}>{value}</button>
);
}
function Board({xIsNext, squares,onPlay}) {
  const weHaveWinner = CalculateWinner(squares)
  let status;
  function handleClick(i){
    if(CalculateWinner(squares) || squares[i]){
      return
    }
    const nextSquares = squares.slice();
    if(xIsNext){
      nextSquares[i] = "X";
    }else{
      nextSquares[i] = "O";
    }
    onPlay(nextSquares);
  }
  if(weHaveWinner){
    status = "Ganador: " + weHaveWinner;
  } else {
    status = "Siguiente jugador: " + (xIsNext ? "X" : "O");
  }
  function createBoard(){
    const board = [];
    for(let row = 0;row < 3;row++){
    const columns = [];
    for (let col = 0; col < 3; col++) {
      const index = row * 3 + col;
        columns.push(
          <Square
            key={index}
            value={squares[index]}
            onShapeClick={() => handleClick(index)}/>
        );
      }
      board.push(
        <div className="board-row">
          {columns}
        </div>
      );
    }
    return board;
  }
  /*function renderSquare(index){
    return {value:squares[index], onShapeClick : () => handleClick(index)}
  }
  const {value1,onShapeClick1} = renderSquare(1);*/

  return(
    <> 
    <div className="status">{status}</div>
    {createBoard()}
    {/*<div className="board-row">
        <Square {...renderSquare(0)}Los tres puntos hacen una separacion del objeto que es lo que necesitamos para la llamada a la funcion (spread operator)/>
        <Square value={squares[1]} onShapeClick = {() => handleClick(1)}/*value={value1} onShapeClick = {onShapeClick1}Se puede utilizar una desestructuracion de los objetos que se devuelven en un moemnto dado para recuperar sus valores/>
        <Square value={squares[2]} onShapeClick = {() => handleClick(2)}/*Si pasas como prop en vez de funcion no funciona/>
    </div>
        <div className="board-row">
        {Square({value:squares[3],onShapeClick:() => handleClick(3)})/*Se puede pasar como objeto, caso suuuuper raro}
        <Square value={squares[4]} onShapeClick = {() => handleClick(4)}/>
        <Square value={squares[5]} onShapeClick = {() => handleClick(5)}/>
    </div>*/
    }
    </>
    );
}
function CalculateWinner(squares){
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
  ];
  for(let i=0;i < lines.length;i++ ){
    const[a,b,c] = lines[i];
    if(squares[a] && squares[a] === squares[b] && squares[a] === squares[c]){
      return squares[a];
    }
  }
  return null;
}
export default function Game() {
  const [history, setHistory] = useState([Array(9).fill(null)]);
  const [currentMove, setCurrentMove] = useState(0);
  const xIsNext = currentMove % 2 === 0;
  const currentSquares = history[currentMove];

  function handlePlay(nextSquares) {
    const nextHistory = [...history.slice(0, currentMove + 1), nextSquares];
    setHistory(nextHistory);
    setCurrentMove(nextHistory.length - 1);
  }

  function jumpTo(nextMove) {
    setCurrentMove(nextMove);
  }

  const moves = history.map((squares, move) => {
    let description;
    if (move===currentMove) {
      description = 'Esta en la jugada' + move;
    } else if(move <= 0){
      description = 'Ir al inicio del juego';
    }else {
      description = 'Ir hacia la jugada #' + move;
    }
    return (
      <li key={move}>
        <button onClick={() => jumpTo(move)}>{description}</button>
      </li>
    );
  });

  return (
    <div className="game">
      <div className="game-board">
        <Board xIsNext={xIsNext} squares={currentSquares} onPlay={handlePlay} />
      </div>
      <div className="game-info">
        <ol>{moves}</ol>
      </div>
    </div>
  );
}
