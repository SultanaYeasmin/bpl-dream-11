import './App.css';
import Nav from './components/Nav/Nav';
import Banner from './components/Banner/Banner';
import { useState, useEffect } from 'react';
import Toggle from './components/Toggle/Toggle';
import Players from './components/Players/Players';
import Selected from './components/Selected/Selected';
import Footer from './components/Footer/Footer';
// import Newsletter from './components/Newsletter/Newsletter';


function App() {
  const [credit, setCredit] = useState(0);
  const [status, setStatus] = useState(true);
  const [selectedList, setSelected] = useState([]);
  const [players, setPlayers] = useState([])

  useEffect(() => {
    fetch('players.json')
      .then(res => res.json())
      .then(data => setPlayers(data))
  }, [])

// const handleAddMorePlayer = (state) = {
//  const new = state;
//   setStatus(new);
// }


  const handleDelete = (playerId) => {
    const newSelectedList = selectedList.filter(p => playerId !== p.playerId);
    console.log(newSelectedList, playerId);
    setSelected(newSelectedList);
  }

  const handleSelectedPlayers = player => {
    if (player.bidding_price <= credit) {
      if (selectedList.length < 6) {
        const isExist = selectedList.find(p => p.playerId === player.playerId);
        console.log(isExist);

        if (!isExist) {
          const newSelected = [...selectedList, player]
          setSelected(newSelected);
          const newCredit = credit - player.bidding_price;
          setCredit(newCredit);
        }
        else {
          alert("already exist")
        }
      }
      else {
        alert("not more than 6 allowed")
      }
    }
    else {
      alert("sry! no money")
    }
  }

  const handleCredit = () => {
    const newCredit = 10000000 + credit;
    setCredit(newCredit);
  }

  const handleAvailable = (status) => {
    if (status) {
      const newStatus = true;
      setStatus(newStatus)
    }
    else {
      const newStatus = false;
      setStatus(newStatus)
    }
  }

  console.log(credit, status)
  return (
    <>
      <div>
        <Nav credit={credit}></Nav>
        <Banner handleCredit={handleCredit}></Banner>
        <Toggle selectedList={selectedList} status={status} handleAvailable={handleAvailable}></Toggle>
        {status ? <Players players={players} handleSelectedPlayers={handleSelectedPlayers}></Players> : <Selected handleDelete={handleDelete} selectedList={selectedList} handleAvailable={handleAvailable}></Selected>}
        {/* <Newsletter></Newsletter> */}
        <Footer></Footer>


      </div>
    </>
  )
}

export default App;
