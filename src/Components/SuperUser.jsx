import React from 'react'
import { useState,useEffect } from 'react'
function SuperUser() {
    const [events, setEvents] = useState([]);
useEffect(() => {
  async function fetchEvents() {
    const res = await fetch('http://localhost:5000/api/getunapprovedvents', { method: 'POST' });
    const data = await res.json();
    setEvents(Array.isArray(data.events) ? data.events : []); // replace state
  }
  fetchEvents();
}, []); // run once

const handleAccept = async (eventData) => {
  try {
    const res = await fetch('http://localhost:5000/api/approvedevents', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ _id: eventData._id })
    });
    const result = await res.json();
    if (result.success) {
      setEvents(prev => prev.filter(ev => ev._id !== eventData._id)); // remove locally
    }
  } catch (err) {
    console.error(err);
  }
};

const handleReject = (eventData) => {
  setEvents(prev => prev.filter(ev => ev._id !== eventData._id));
};



  return (
    <div>
      <div className="container mt-4">
        <div className="row g-2">
          {
            events.map((event,index)=>(
              <div key={event._id} className="col-xxl-4 col-xl-3 col-lg-3 col-md-4 col-sm-6 col-xs-12">
                <div className="card">
                  <img src={event.image} className='card-img-top img-fluid' alt={event.title} style={{objectFit: 'cover', height: '200'}}></img>
                  <div className='card-body d-flex flex-column justify-content-between'>
                    <h5 className="card-title">{event.title}</h5>
                    <p className='mb-1'>{event.startDate} - {event.endDate}</p>
                    <p className='card-text flex-grow-1'>Address : {event.address}</p>
                    <div className='mt-3 mt-auto d-flex gap-2 justify-content-center'>
                    <button className='btn btn-success' onClick={() => handleAccept(event)}>Approve</button>
                    <button className='btn btn-danger' onClick={() => handleReject(event)}>Reject</button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          }
        </div>
      </div>
    </div>
  )
}

export default SuperUser