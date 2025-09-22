const AvailablePlayer = ({ isActive, handleIsActive }) => {
    return (
        <div className="flex justify-between w-11/12 mx-auto">
            <h1 className="font-bold text-3xl">AvailablePlayer</h1>
            <div className="join">
                <button onClick={() => handleIsActive(isActive)} className={`btn rounded-l-xl ${isActive ? 'bg-[#E7FE29]' : 'bg-[#d0d0d0] '} `}>Available</button>
                <button onClick={() => handleIsActive(isActive)} className={`btn rounded-r-xl  ${isActive ? 'bg-[#d0d0d0]' : ' bg-[#E7FE29]'}  `}>Selected 0</button>
            </div>
        </div>
    );
};

export default AvailablePlayer;