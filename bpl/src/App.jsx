import { Suspense, useState } from 'react'
import './App.css'
import Players from './Component/Players/Players'
import Navbar from './Component/Navbar/Navbar'
import Banner from './Component/Banner/Banner'
import AvailablePlayer from './Component/AvailablePlayer/AvailablePlayer'


function App() {
  const playersPromise = fetch('player.json')
    .then(res => res.json())
  // for coin update
  const [coin, setCoin] = useState(6000);
  const addSixThousandCoin = () => {
    const coins = coin + 6000;
    setCoin(coins)

  }
  // for btn color change
  const [isActive, setIsActive] = useState(true)
  const handleIsActive = (on) => {
    return setIsActive(!on)
  }

  return (

    <>
      {/* navbar */}
      <Navbar coin={coin} ></Navbar>
      {/* Banner */}
      <Banner addSixThousandCoin={addSixThousandCoin}></Banner>
      {/* AvailablePlayer */}
      <AvailablePlayer isActive={isActive} handleIsActive={handleIsActive}></AvailablePlayer>
      <Suspense fallback={<>Loading........</>}>
        <Players playersPromise={playersPromise}></Players>
      </Suspense>
    </>
  )
}

export default App
