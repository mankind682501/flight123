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
      duration: "1h 55m"
    },
    {
      flightno: '6E203',
      flightname: 'Indigo',
      from: "Kochi",
      to: "Bangalore",
      time: "3.30pm",
      price: 5000,
      duration: "2h 55m"
    },
    {
      flightno: 'SG305',
      flightname: 'SpiceJet',
      from: 'Kochi',
      to: "Chennai",
      time: "1.30pm",
      price: 7000,
      duration: "2h 55m"
    },
    {
      flightno: 'UK411',
      flightname: 'Vistara',
      from: 'Kochi',
      to: "Ahmedabad",
      time: "4.30pm",
      price: 8000,
      duration: "3h 55m"
    },
    {
      flightno: 'A1450',
      flightname: 'Air India',
      from: 'Kochi',
      to: "Delhi",
      time: "2.30pm",
      price: 5000,
      duration: "2h 55m"
    }
  ];

  const [flights, setFlights] = useState(flightDetails);
  const [minFilter, setMinFilter] = useState(0);
  const [maxFilter, setMaxFilter] = useState(10000);
  const [sortBy, setSortBy] = useState('price');

 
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

  return (
    <>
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
                  <td>{flight.flightname}</td>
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
    </>
  );
}

export default App;
