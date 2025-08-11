import { useState } from 'react';
import { pageData } from './data/pagedata.js';
import { newsData } from './data/newdata.js';
import { bestSellerGames } from './data/bestSellerGames.js';
import { lanzamientosGames } from './data/lanzamientosGames.js';
import Header from './components/header/header.jsx';
import HeroBanner from './components/HeroBanner/HeroBanner.jsx';
import Destacados from './components/Destacados/Destacados.jsx';
import GamestoreSection from './components/GamestoreSection/GamestoreSection.jsx';
import Divider from './components/Divider/Divider.jsx';
import ExplorarCon from './components/ExplorarCon/ExplorarCon.jsx';
import NewsSection from './components/NewsSection/NewsSection.jsx';
import GameSection from './components/GameSection/GameSection.jsx';
import LanzamientosGames from './components/Lanzamientosgames/Lanzamientosgames.jsx';
import Minifooter from './components/Minifooter/Minifooter.jsx';
import Footer from './components/Footer/Footer.jsx';

function App() {
	return (
		<div>
			<Header data={pageData.nintendoHeader} />
			<Divider />
			<HeroBanner data={pageData.heroBanner} />
			<Divider />
			<Destacados data={pageData.featuredGames} />
			<Divider />
			<GamestoreSection data={pageData.gameStoreData} />
			<Divider />
			<ExplorarCon data={pageData.explorarConsole} />
			<Divider />
			<NewsSection data={newsData} />
			<GameSection data={bestSellerGames} />
      <LanzamientosGames games={lanzamientosGames} />
      <Minifooter games={lanzamientosGames} />
      <Footer data={pageData.footer} />
		</div>
	);
}

export default App;
