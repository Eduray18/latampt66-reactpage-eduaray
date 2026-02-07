import React from "react";

const Card = () => {
	return (
		<div className="col-lg-3 col-md-6 mb-4">
			<div className="card h-100">
				<img src="https://via.placeholder.com/500x325" className="card-img-top" alt="Card cap" />
				<div className="card-body text-center">
					<h5 className="card-title fw-bold">Card title</h5>
					<p className="card-text">Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sapiente esse necessitatibus neque.</p>
				</div>
				<div className="card-footer bg-light border-top-0 text-center py-3">
					<a href="#" className="btn btn-primary">Find Out More!</a>
				</div>
			</div>
		</div>
	);
};

export default Card;