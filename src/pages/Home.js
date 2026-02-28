import React from 'react'
import Header from '../components/Header';
import Footer from '../components/Footer';

function Home() {
  return (
    <>
   <Header></Header>  
    <div className="container-fluid">
        <div id="carouselExampleCaptions" className="carousel slide">
        <div className="carousel-indicators">
            <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="0" className="active" aria-current="true" aria-label="Slide 1"></button>
            <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="1" aria-label="Slide 2"></button>
            <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="2" aria-label="Slide 3"></button>
        </div>
        <div className="carousel-inner">
            <div className="carousel-item active">
            <img src="https://placehold.co/1400x800" 
            className="d-block w-100"
            alt="..." />
            <div className="carousel-caption">
                <h5>Best in Physical Activities and games</h5>
                <p>Students acheived gold medals and silver in olympics</p>
            </div>
            </div>
            <div className="carousel-item">
            <img src="https://placehold.co/1400x800"
            className="d-block w-100"
            alt="..."/>
            <div class="carousel-caption">
                <h5>100% Placement Records</h5>
                <p>Proud moments! Our students are making their mark in the world.</p>
            </div>
            </div>
            <div className="carousel-item">
            <img src="https://placehold.co/1400x800"
            className ="d-block w-100" 
            alt="..." />
            <div class="carousel-caption">
                <h5>Third slide label</h5>
                <p>Some representative placeholder content for the third slide.</p>
            </div>
            </div>
        </div>
        <button
          className="carousel-control-prev"
          type="button"
          data-bs-target="#carouselExampleCaptions"
          data-bs-slide="prev"
        >

          <span className="carousel-control-prev-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Previous</span>

        </button>
        <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide="next">
            <span className="carousel-control-next-icon" aria-hidden="true"></span>
            <span className="visually-hidden">Next</span>
        </button>
    </div>
    </div>
    <div className="container mt-4">
      {/* Alert section */}
      <div className="alert alert-info text-center">
        BIT Students got 1st place in{" "}
        <span className="badge bg-success">Smart India Hackathon</span>
      </div>

      <div className="row text-center">
        <h2>Bannari Amman Institute of Technology</h2>
        <p>
          Bannari Amman Institute of Technology is an Autonomous, Self-financing
          Engineering College, Approved by AICTE, New Delhi and Affiliated to Anna
          University, Chennai. Nestled on the banks of The River Bhavani, BIT
          campus provides environment for learning in harmony with nature, away
          from the odds of the city life. The spacious and the earth hugging
          buildings punctuated with landscaped courtyards and pathways are
          designed to emphasise the business ethics and characteristics of an
          excellent centre for learning.
        </p>
      </div>

      {/* Card section */}
      <div className="row mt-4">
        <div className="col">
          <div className="card" style={{ width: "18rem" }}>
            <img
              src="https://placehold.co/280x140"
              className="card-img-top"
              alt="card1"
            />
            <div className="card-body">
              <h5 className="card-title">Card title</h5>
              <p className="card-text">
                Some quick example text to build on the card title.
              </p>
              <a href="/" className="btn btn-primary">
                Go somewhere
              </a>
            </div>
          </div>
        </div>

        <div className="col">
          <div className="card" style={{ width: "18rem" }}>
            <img
              src="https://placehold.co/280x140"
              className="card-img-top"
              alt="card2"
            />
            <div className="card-body">
              <h5 className="card-title">Card title</h5>
              <p className="card-text">
                Some quick example text to build on the card title.
              </p>
              <a href="/" className="btn btn-primary">
                Go somewhere
              </a>
            </div>
          </div>
        </div>

        <div className="col">
          <div className="card" style={{ width: "18rem" }}>
            <img
              src="https://placehold.co/280x140"
              className="card-img-top"
              alt="card3"
            />
            <div className="card-body">
              <h5 className="card-title">Card title</h5>
              <p className="card-text">
                Some quick example text to build on the card title.
              </p>
              <a href="/" className="btn btn-primary">
                Go somewhere
              </a>
            </div>
          </div>
        </div>

        <div className="col">
          <div className="card" style={{ width: "18rem" }}>
            <img
              src="https://placehold.co/280x140"
              className="card-img-top"
              alt="card4"
            />
            <div className="card-body">
              <h5 className="card-title">Card title</h5>
              <p className="card-text">
                Some quick example text to build on the card title.
              </p>
              <a href="/" className="btn btn-primary">
                Go somewhere
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
    <Footer></Footer>
    </>

  );
}

export default Home
