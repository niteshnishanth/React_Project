import React from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';
import './page3.css'
function Page() {
  const [events, setEvents] = React.useState([]);

  React.useEffect(() => {
    const fetchEvents = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/loadapevents', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          }
        });
        const data = await response.json();
        if (data.success) {
          setEvents(data.events);
        } else {
          console.error('Failed to load events');
        }
      } catch (err) {
        console.error('Error fetching events:', err);
      }
    };
    fetchEvents();
  }, []);

  return (
    <div>
      <div className="container mt-4">
        <div className="row g-2">
          {
            events.map((event,index)=>(
              <div key={index} className="col-xxl-4 col-xl-3 col-lg-3 col-md-4 col-sm-6 col-xs-12">
                <div className="card">
                  <img src={event.image} className='card-img-top' alt={event.title}></img>
                  <div className='card-body'>
                    <h5 className="card-title">{event.title}</h5>
                    <p>{event.startDate} - {event.endDate}</p>
                    <p className='card-text'>Address : {event.address}</p>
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

export default Page