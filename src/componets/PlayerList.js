import React from 'react'
import Player from './Player'

function PlayerList({players}) {
    console.log(players)
  return (
    <div style= {{display:"flex", justifyContent:"space-between",marginTop:"30px"}}>
        {players.map((el)=><Player el={el}/>)}
    </div>
  )
}

export default PlayerList