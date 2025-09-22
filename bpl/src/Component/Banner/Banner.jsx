import { useState } from 'react';
import bannerImg from '../../assets/banner-main.png'

const Banner = ({ addSixThousandCoin }) => {

    return (
        <div className='w-11/12 mx-auto p-5'>
            {/* <div className={`bg-[url(${bannerShadowImg})] h-96`}> */}
            <div className='bg-[url(../../assets/bg-shadow.png)] h-full bg-black rounded-xl p-4 bg-no-repeat bg-cover bg-center py-10'>
                <div className='text-white flex flex-col justify-center items-center sm:gap-y-10 gap-y-5'><img src={bannerImg} alt="" />
                    <h1 className='text-center font-bold sm:text-4xl text-2xl'>Assemble Your Ultimate Dream 11 Cricket Team</h1>
                    <p className='font-medium sm:text-2xl text-xl'>Beyond Boundaries Beyond Limits</p>
                    <button onClick={addSixThousandCoin} className='btn bg-[#E7FE29] text-black border-2 border-[#E7FE29] font-bold'>Claim Free Credit</button>
                </div>
            </div>
        </div>
    );
};

export default Banner;