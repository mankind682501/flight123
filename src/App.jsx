import React, { useState } from 'react';
import './App.css';
import Nav from 'react-bootstrap/Nav';
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
 const flightDetails = [
  {
    flightno: 'A101',
    flightname: 'Air India',
    from: "Kochi",
    to: "Mumbai",
    time: "2.30pm",
    price: 3000,
    duration: "1h 55m",
    logo: "https://media.webdesignerdepot.com/spai/q_lossy+w_1056+h_1056+to_auto+ret_img/webdesignerdepot-wp.s3.us-east-2.amazonaws.com/2023/08/11062906/air-india-old-logo.1.jpg"
  },
  {
    flightno: '6E203',
    flightname: 'Indigo',
    from: "Kochi",
    to: "Bangalore",
    time: "3.30pm",
    price: 5000,
    duration: "2h 55m",
    logo: "data:image/jpeg;base64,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"
  },
  {
    flightno: 'SG305',
    flightname: 'SpiceJet',
    from: 'Kochi',
    to: "Chennai",
    time: "1.30pm",
    price: 7000,
    duration: "2h 55m",
    logo: "https://1000logos.net/wp-content/uploads/2021/07/SpiceJet-Logo.jpg"
  },
  {
    flightno: 'UK411',
    flightname: 'Vistara',
    from: 'Kochi',
    to: "Ahmedabad",
    time: "4.30pm",
    price: 8000,
    duration: "3h 55m",
    logo: "https://airhex.com/images/airline-logos/alt/vistara.png"
  },
  {
    flightno: 'A1450',
    flightname: 'Air India',
    from: 'Kochi',
    to: "Delhi",
    time: "2.30pm",
    price: 5000,
    duration: "2h 55m",
    logo: "https://media.webdesignerdepot.com/spai/q_lossy+w_1056+h_1056+to_auto+ret_img/webdesignerdepot-wp.s3.us-east-2.amazonaws.com/2023/08/11062906/air-india-old-logo.1.jpg"
  }
];


  const [flights, setFlights] = useState(flightDetails);
  const [minFilter, setMinFilter] = useState(0);
  const [maxFilter, setMaxFilter] = useState(10000);
  const [sortBy, setSortBy] = useState('price');

  // Form state
  const [newFlight, setNewFlight] = useState({
    flightno: '',
    flightname: '',
    from: '',
    to: '',
    time: '',
    price: '',
    duration: '',
    logo: ''
  });

  const parseTimeToDate = (timeStr) => {
    const [hourMin, period] = timeStr.split(/(am|pm)/i);
    let [hours, minutes] = hourMin.split('.').map(Number);

    if (period.toLowerCase() === 'pm' && hours !== 12) {
      hours += 12;
    } else if (period.toLowerCase() === 'am' && hours === 12) {
      hours = 0;
    }

    const date = new Date();
    date.setHours(hours);
    date.setMinutes(minutes);
    date.setSeconds(0);
    date.setMilliseconds(0);

    return date;
  };

  const parseDurationToMinutes = (durationStr) => {
    const match = durationStr.match(/(\d+)h\s*(\d+)m/);
    if (!match) return 0;
    const [, hours, minutes] = match;
    return parseInt(hours) * 60 + parseInt(minutes);
  };

  const sortFlights = (flights, sortBy) => {
    return [...flights].sort((a, b) => {
      if (sortBy === 'price') {
        return a.price - b.price;
      } else if (sortBy === 'time') {
        return parseTimeToDate(a.time) - parseTimeToDate(b.time);
      } else if (sortBy === 'duration') {
        return parseDurationToMinutes(a.duration) - parseDurationToMinutes(b.duration);
      }
      return 0;
    });
  };

  const filterFlights = (flights) => {
    if (sortBy === 'price') {
      return flights.filter(flight => flight.price >= minFilter && flight.price <= maxFilter);
    }

    if (sortBy === 'duration') {
      return flights.filter(flight => {
        const durationInMin = parseDurationToMinutes(flight.duration);
        return durationInMin >= minFilter && durationInMin <= maxFilter;
      });
    }

    return flights;
  };

  const filteredAndSortedFlights = sortFlights(filterFlights(flights), sortBy);

  // Handle form input change
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewFlight({ ...newFlight, [name]: value });
  };

  // Handle add flight
  const handleAddFlight = (e) => {
    e.preventDefault();
    if (
      newFlight.flightno &&
      newFlight.flightname &&
      newFlight.from &&
      newFlight.to &&
      newFlight.time &&
      newFlight.price &&
      newFlight.duration &&
      newFlight.logo
    ) {
      setFlights([...flights, { ...newFlight, price: Number(newFlight.price) }]);
      setNewFlight({ flightno: '', flightname: '', from: '', to: '', time: '', price: '', duration: '', logo: '' });
    } else {
      alert("Please fill all fields!");
    }
  };

  return (
    <>
      <div style={{}}>
        <Nav className="p-3 bg-light d-flex align-items-center justify-content-between">
          <img
            src="https://img.freepik.com/premium-vector/aviation-airplane-airport-modern-logo-symbol-icon-vector-graphic-minimalism-design-illustration_629573-222.jpg"
            alt="logo"
            width="80px"
            height="80px"
          />
          <h1 className="text-center flex-grow-1">Flight Data</h1>
        </Nav>
  
        <div className="container mt-4">
          {/* Filters */}
          <div className="filters mb-3 d-flex gap-3 align-items-center flex-wrap">
            <label>
              Sort by:
              <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="ms-1 form-select">
                <option value="price">Price</option>
                <option value="time">Departure Time</option>
                <option value="duration">Duration</option>
              </select>
            </label>
  
            {sortBy === 'price' && (
              <>
                <label>
                  Min Price:
                  <input
                    type="number"
                    value={minFilter}
                    onChange={(e) => setMinFilter(Number(e.target.value))}
                    className="ms-1 form-control"
                  />
                </label>
  
                <label>
                  Max Price:
                  <input
                    type="number"
                    value={maxFilter}
                    onChange={(e) => setMaxFilter(Number(e.target.value))}
                    className="ms-1 form-control"
                  />
                </label>
              </>
            )}
  
            {sortBy === 'duration' && (
              <>
                <label>
                  Min Duration (min):
                  <input
                    type="number"
                    value={minFilter}
                    onChange={(e) => setMinFilter(Number(e.target.value))}
                    className="ms-1 form-control"
                  />
                </label>
  
                <label>
                  Max Duration (min):
                  <input
                    type="number"
                    value={maxFilter}
                    onChange={(e) => setMaxFilter(Number(e.target.value))}
                    className="ms-1 form-control"
                  />
                </label>
              </>
            )}
          </div>
  
          {/* Add Flight Form */}
          <div className="card p-3 mb-4 shadow-sm">
            <h4>Add New Flight</h4>
            <form onSubmit={handleAddFlight} className="row g-3">
              <div className="col-md-2">
                <input
                  type="text"
                  name="flightno"
                  value={newFlight.flightno}
                  onChange={handleInputChange}
                  placeholder="Flight No"
                  className="form-control"
                />
              </div>
              <div className="col-md-2">
                <input
                  type="text"
                  name="flightname"
                  value={newFlight.flightname}
                  onChange={handleInputChange}
                  placeholder="Flight Name"
                  className="form-control"
                />
              </div>
              <div className="col-md-2">
                <input
                  type="text"
                  name="from"
                  value={newFlight.from}
                  onChange={handleInputChange}
                  placeholder="From"
                  className="form-control"
                />
              </div>
              <div className="col-md-2">
                <input
                  type="text"
                  name="to"
                  value={newFlight.to}
                  onChange={handleInputChange}
                  placeholder="To"
                  className="form-control"
                />
              </div>
              <div className="col-md-2">
                <input
                  type="text"
                  name="time"
                  value={newFlight.time}
                  onChange={handleInputChange}
                  placeholder="Time (e.g. 2.30pm)"
                  className="form-control"
                />
              </div>
              <div className="col-md-1">
                <input
                  type="number"
                  name="price"
                  value={newFlight.price}
                  onChange={handleInputChange}
                  placeholder="Price"
                  className="form-control"
                />
              </div>
              <div className="col-md-2">
                <input
                  type="text"
                  name="duration"
                  value={newFlight.duration}
                  onChange={handleInputChange}
                  placeholder="Duration (e.g. 2h 30m)"
                  className="form-control"
                />
              </div>
              <div className="col-md-3">
                <input
                  type="text"
                  name="logo"
                  value={newFlight.logo}
                  onChange={handleInputChange}
                  placeholder="Logo URL"
                  className="form-control"
                />
              </div>
              <div className="col-12">
                <button type="submit" className="btn btn-primary">Add Flight</button>
              </div>
            </form>
          </div>
  
          {/* Flight Table */}
          <table className="table table-striped table-bordered">
            <thead className="table-dark">
              <tr>
                <th>Flight No</th>
                <th>Flight Name</th>
                <th>From</th>
                <th>To</th>
                <th>Departure Time</th>
                <th>Price</th>
                <th>Duration</th>
              </tr>
            </thead>
            <tbody>
              {filteredAndSortedFlights.length > 0 ? (
                filteredAndSortedFlights.map((flight, index) => (
                  <tr key={index}>
                    <td>{flight.flightno}</td>
                    <td>
                      <img src={flight.logo} alt={flight.flightname} width="40" height="40" className="me-2" />
                      {flight.flightname}
                    </td>
                    <td>{flight.from}</td>
                    <td>{flight.to}</td>
                    <td>{flight.time}</td>
                    <td>₹{flight.price}</td>
                    <td>{flight.duration}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="text-center">No flights found</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
    
      </div>
        </>
  );
}

export default App;
