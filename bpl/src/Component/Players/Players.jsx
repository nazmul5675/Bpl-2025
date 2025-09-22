import React, { use } from 'react';
import Player from '../Player/Player';

const Players = ({ playersPromise }) => {
    const players = use(playersPromise)
    console.log(players);
    return (
        <div className='w-11/12 mx-auto my-10'>
            {/* {players.length} */}

            <div className='grid sm:grid-cols-3 grid-cols-1 gap-y-5'>
                {
                    players.map(player => <Player key={player.
                        playerId} player={player}></Player>)
                }
            </div>


        </div>

    );
};

export default Players;