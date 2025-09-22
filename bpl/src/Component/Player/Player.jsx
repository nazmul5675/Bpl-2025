import { RxAvatar } from "react-icons/rx";
import { CiFlag1 } from "react-icons/ci";

const Player = ({ player }) => {
    const { battingStyle, biddingPrice, bowlingStyle, country, image, name, playerId, rating, role } = player;


    return (
        <div className='flex flex-col justify-center items-center'>
            <div className="card bg-base-100 w-96 shadow-sm">
                <figure className="px-10 pt-10">
                    <img
                        src={image}
                        alt={name}
                        className="rounded-xl w-96 h-96 object-cover" />
                </figure>
                <div className="card-body py-4">
                    <h1 className='text-xl flex items-center gap-x-2'><RxAvatar /> {name}</h1>
                    <div className="flex justify-between">
                        <span className="flex items-center gap-x-2"><CiFlag1 /> {country}</span>
                        <button className="btn"> {role}</button>
                    </div>

                    <div className="border-t border-gray-200 py-4"></div>

                    <div className="flex justify-between items-center py-2">
                        <h1>Rating</h1>
                        <div> <p>{rating}</p></div>
                    </div>
                    <div className="flex justify-between items-center py-2">
                        <h1>{battingStyle}</h1>
                        <div> <p>{bowlingStyle}</p></div>
                    </div>
                    <div className="flex justify-between items-center py-2">
                        <h1>Price : {biddingPrice}</h1>
                        <div> <button className="btn">Chose Player</button></div>
                    </div>


                </div>
            </div>
        </div>
    );
};

export default Player;