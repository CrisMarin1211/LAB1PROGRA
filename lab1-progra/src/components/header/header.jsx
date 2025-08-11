import React from 'react';
import './Header.css';

const Header = ({ data }) => {
	if (!data) return null;

	return (
		<header className='header'>

			<div className='header-logo'>
				<img src={data.logo} alt='Nintendo Logo' />
			</div>

			<nav className='header-nav'>
				<ul>
					{data.navigation.map((item, index) => (
						<li key={index} className='nav-item'>
							<img src={item.icon} alt={item.name} className='nav-icon' />
							<span>{item.name}</span>
						</li>
					))}
				</ul>
			</nav>

			<div className='header-spacer'></div>


			<div className='header-actions'>

				<button className='header-btn'>
					<img src={data.searchIcon} alt='Buscar' className='header-icon' />
					Buscar
				</button>

				<button className='header-btn'>
					<img src={data.wishlistIcon} alt='Lista de deseos' className='header-icon' />
				</button>

				{data.userOptions.map((opt, index) => (
					<button key={index} className='header-btn-login'>
						<img src={opt.icon} alt={opt.name} className='user-icon' />
						{opt.name}
					</button>
				))}

				<img src={data.countryFlag} alt='País' className='header-flag' />
			</div>
		</header>
	);
};

export default Header;
