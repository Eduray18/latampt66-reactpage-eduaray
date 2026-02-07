import React from "react";


import Navbar from "./Navbar.jsx";
import Jumbotron from "./Jumbotron.jsx";
import Card from "./Card.jsx";

const Home = () => {
	return (
		<div className="d-flex flex-column min-vh-100">
			<Navbar />
			<div className="container px-lg-5">
				<Jumbotron />
				<div className="row">
					<Card />
					<Card />
					<Card />
					<Card />
				</div>
			</div>
			<footer className="py-5 bg-dark mt-auto">
				<div className="container">
					<p className="m-0 text-center text-white">Copyright © Your Website 2026</p>
				</div>
			</footer>
		</div>
	);
};

export default Home;