import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

function Homepage() {
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [address, setAddress] = useState("");
  const [image, setImage] = useState("");
  const [description, setDescription] = useState("");
  const [message, setMessage] = useState("");

  const handleEvent = () => {
    setShowForm(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const eventData = {
      title,
      startDate,
      endDate,
      address,
      image,
      description
    };
    try {
      const response = await fetch('http://localhost:5000/api/events', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(eventData)
      });
      const data = await response.json();
      if (data.success) {
        setMessage("Event submitted successfully!");
        setShowForm(false);
        setTitle("");
        setStartDate("");
        setEndDate("");
        setAddress("");
        setImage("");
        setDescription("");
      } else {
        setMessage(data.message || "Submission failed.");
      }
    } catch (err) {
      setMessage("Error submitting event.");
    }
  };
 const handleChangeImage = (e) => {
  const file = e.target.files[0];
  const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png'];

  if (file && allowedTypes.includes(file.type)) {
    const reader = new FileReader();
    reader.onloadend = () => {
      setImage(reader.result); // save as base64 string
    };
    reader.readAsDataURL(file);
  } else {
    alert("Please select a valid image file (jpg or png)");
    e.target.value = "";
    setImage(null);
  }
};


  return (
    <div className="container my-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2 className="h4 mb-0">Create Event</h2>
        <button className="btn btn-outline-primary btn-sm" onClick={handleEvent}>
          Post New
        </button>
      </div>

      {message && <div className='alert alert-info mt-2'>{message}</div>}

      {showForm && (
        <div className="card shadow-sm mt-3" style={{minHeight: "calc(100vh)",overflowY: 'auto' }}>
          <div className="card-body">
            <form onSubmit={handleSubmit}>
              <div className="row g-6">
                <div className="col-12 col-md-8">
                  <label className="form-label small">Event Title</label>
                  <input
                    type="text"
                    className="form-control"
                    value={title}
                    onChange={e => setTitle(e.target.value)}
                    required
                    placeholder="Enter event title"
                  />
                </div>

                <div className="col-6 col-md-2">
                  <label className="form-label small">Start</label>
                  <input
                    type="date"
                    className="form-control"
                    value={startDate}
                    min={new Date().toISOString().split('T')[0]}
                    onChange={e => setStartDate(e.target.value)}
                  />
                </div>

                <div className="col-6 col-md-2">
                  <label className="form-label small">End</label>
                  <input
                    type="date"
                    className="form-control"
                    value={endDate}
                    min={startDate}
                    onChange={e => setEndDate(e.target.value)}
                    required
                  />
                </div>

                <div className="col-12">
                  <label className="form-label small">Address</label>
                  <input
                    type="text"
                    className="form-control"
                    value={address}
                    onChange={e => setAddress(e.target.value)}
                    placeholder="Venue or location"
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label small">Image</label>
                  <input
                    name="image"
                    type="file"
                    className="form-control"
                    accept="image/*"
                    onChange={handleChangeImage}
                  />
                </div>

                <div className="col-md-6 d-flex align-items-center">
                  {image ? (
                    <div className="w-100 d-flex justify-content-center" style={{ maxHeight: 140, overflow: 'hidden' }}>
                      <img
                        src={image}
                        alt="preview"
                        className="img-fluid rounded"
                        style={{ maxHeight: 140, objectFit: 'cover', }}
                      />
                    </div>
                  ) : (
                    <div className="text-muted small">No image selected</div>
                  )}
                </div>
                
                <div className="col-12">
                  <label className="form-label small">Description</label>
                  <textarea
                    className="form-control"
                    value={description}
                    onChange={e => setDescription(e.target.value)}
                    rows={1}
                    placeholder="Short description about the event"
                    style={{
                      resize: 'vertical',
                      overflowY: 'auto',           // allow scrolling when long
                      overflowWrap: 'break-word',  // break long words
                      wordBreak: 'break-word',
                      whiteSpace: 'pre-wrap',
                      boxSizing: 'border-box',
                      maxHeight: 250,
                       // prevent growing beyond container
                    }}
                  />
                </div>
                    <p></p>
                    <p></p>
                    <p></p>
                    <p></p>
                <div className="col-12 d-flex justify-content-end gap-2">
                  <button type="button" className="btn btn-secondary" onClick={() => setShowForm(false)}>
                    Cancel
                  </button>&nbsp;&nbsp;
                  <button type="submit" className="btn btn-primary">
                    Submit
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Homepage;