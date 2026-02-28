import React from 'react'
import Header from '../components/Header';
import Footer from '../components/Footer';

function About() {
  return (
    <>
    <Header></Header>
      <div className="container">
        <nav aria-label="breadcrumb"></nav>

        <h1>About our Internship program</h1>

        <p>This page demonstrates internship program details.</p>

        <div className="row border">
          <div className="col-6">
            <h3>Frontend focus</h3>
            <p>Hands-on learning with HTML, CSS, Bootstrap, and React.</p>
          </div>
          <div className="col-6">
            <h3>Hands-on training</h3>
            <p>Real-world projects and practical experience.</p>
          </div>
        </div>

        <div className="row mt-4">
          <div className="col-8">
            <h3>What Interns will practice</h3>

            <table className="table table-bordered">
              <thead className="table-dark">
                <tr>
                  <th>Topic</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Bootstrap Grid</td>
                  <td>
                    <span className="badge bg-success">Completed</span>
                  </td>
                </tr>
                <tr>
                  <td>Components</td>
                  <td>
                    <span className="badge bg-warning text-dark">
                      In Progress
                    </span>
                  </td>
                </tr>
                <tr>
                  <td>Responsive Layout</td>
                  <td>
                    <span className="badge bg-info text-dark">Upcoming</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="col-4">
            <h5>Learning Progress</h5>

            <div className="mb-3">
              <label className="form-label">HTML</label>
              <div className="progress">
                <div
                  className="progress-bar bg-success"
                  role="progressbar"
                  style={{ width: "80%" }}
                >
                  80%
                </div>
              </div>
            </div>

            <div className="mb-3">
              <label className="form-label">Bootstrap</label>
              <div className="progress">
                <div
                  className="progress-bar bg-info"
                  role="progressbar"
                  style={{ width: "60%" }}
                >
                  60%
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer></Footer>
    </>
  );
}

export default About;

