import React from 'react'

function Result(props) {
  return (
    <>
    <div className = "show-score">
        <h2>Have you any query?</h2>
        <div className = "score-box">
            
         <p><strong>Your Score : {props.score}<br/></strong></p>
        <p><strong>Total Score :{props.totalScore}</strong></p>
          
        
        </div>
        <button id="next-button"onClick={props.tryAgain} >Try Again</button>
        </div>
        </>    
   
  )
}

export default Result
