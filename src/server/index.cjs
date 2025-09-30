const express = require('express');
const app = express();
const cors = require('cors');
app.use(cors());
app.use(express.json());
const port = 5000;
const mongoose = require('mongoose');

mongoose.connect('mongodb+srv://niteshnishanth:nitesh123@cluster0.cwczvul.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0')
    .then(() => { console.log('Connected to MongoDB') })
    .catch((err) => { console.log('Error connecting', err) })

const userSchema = new mongoose.Schema({
    username: String,
    password: String,
    email: String
});
 const eventSchema = new mongoose.Schema({
        title: String,
        startDate: String,
        endDate: String,
        address: String,
        image: String ,
        description: String,
        approved: { type: Boolean, default: false }
    });
const Event = mongoose.model('Event', eventSchema);
const User = mongoose.model('User', userSchema);


// Registration endpoint (unchanged)
app.post('/api/users', async (req, res) => {
    try {
        const { username, password, email } = req.body;
        console.log('Received:', username, email);

        const isValid = await ValidateUser(username, email);

        if (isValid) {
            await InsertUser(username, password, email);
            res.json({ success: true, message: "User inserted" });
        } else {
            res.json({ success: false, message: "User already exists" });
        }
    } catch (err) {
        console.log('Error:', err);
        res.json({ success: false, message: "error" });
    }
});

// Login endpoint
app.post('/login', async (req, res) => {
    try {
        const { username, password } = req.body;
        const user = await User.findOne({ username: username });
        if (!user) {
            return res.json({ success: false, message: "User not found" });
        }
        if (user.password !== password) {
            return res.json({ success: false, message: "Incorrect password" });
        }
        res.json({ success: true, message: "Login successful" });
    } catch (err) {
        console.log('Login error:', err);
        res.json({ success: false, message: "Server error" });
    }
});

app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});

async function ValidateUser(username, email) {
    const uname = await User.findOne({ username: username });
    const mail = await User.findOne({ email: email });
    if (uname != null || mail != null) {
        return false;
    }
    return true;
}

async function InsertUser(username, password, email) {
    const newUser = new User({ username, password, email });
    const result = await newUser.save();
    console.log('User inserted to MongoDB with id:', result._id);
}

// Add Post Event endpoint
app.post('/api/events', async (req, res) => {
    try {
        const { title, startDate, endDate, address, description } = req.body;
        console.log('POST /api/events body:', req.body);
        const image = req.body.image;
        if(!await validatePost(title)){
            return res.json({ success: false, message: "Event already exists" });
        }
        // await insertion so response and logs are deterministic
        const saved = await InsertPost(title, startDate, endDate, address, image, description);

        res.json({ success: true, message: "Event received", id: saved?._id });
    } catch (err) {
        console.log('Error:', err);
        res.json({ success: false, message: "Event already submitted for review" });
    }
});

async function validatePost(title){
    const uname= await Event.findOne({title:title});
    console.log(uname);
    console.log(title);
    if(uname!=null){
        return false;
    }
    return true;
}
async function InsertPost(title, startDate, endDate, address, image, description) {
    const newEvent = new Event({ title, startDate, endDate, address, image, description });
    const result = await newEvent.save();
    console.log('Event inserted to MongoDB with id:', result._id);
    return result;
}
// return only events that are NOT approved
app.post('/api/getevents', async (req, res) => {
  try {
    const events = await Event.find({ /* your filter */ });
    const mapped = events.map(ev => {
      const obj = ev.toObject ? ev.toObject() : ev;
      // handle mongoose Buffer (Buffer) or object form { type: 'Buffer', data: [...] }
      if (obj.image) {
        if (Buffer.isBuffer(obj.image)) {
          obj.image = `data:image/jpeg;base64,${obj.image.toString('base64')}`;
        } else if (obj.image.data && Array.isArray(obj.image.data)) {
          const buf = Buffer.from(obj.image.data);
          obj.image = `data:image/jpeg;base64,${buf.toString('base64')}`;
        } else if (typeof obj.image === 'string' && obj.image.startsWith('http')) {
          // leave as-is (URL)
        } else if (typeof obj.image === 'string' && obj.image.length > 0) {
          // maybe already a base64/data url; leave as-is
        } else {
          obj.image = null;
        }
      } else {
        obj.image = null;
      }
      return obj;
    });
    res.json({ success: true, events: mapped });
  } catch (err) {
    console.error(err);
    res.json({ success: false, message: 'Error fetching events' });
  }
});

// update existing event to mark approved (do NOT create a new Event)
app.post('/api/approvedevents', async (req, res) => {
  try {
    const { _id } = req.body;
    if (!_id) return res.json({ success: false, message: 'Missing id' });

    const updated = await Event.findByIdAndUpdate(_id, { $set: { approved: true } }, { new: true });
    if (!updated) return res.json({ success: false, message: 'Event not found' });

    console.log('Event approved:', updated._id);
    res.json({ success: true, event: updated });
  } catch (err) {
    console.error('Error approving event:', err);
    res.json({ success: false, message: 'Error approving events' });
  }
});
// return only approved events for Page3
app.get('/api/approvedevents', async (req, res) => {
  try {
    const events = await Event.find({ approved: true });
    console.log('fetched approved events:', events.length);
    res.json({ success: true, events });
  } catch (err) {
    console.error('Error fetching approved events:', err);
    res.status(500).json({ success: false, message: 'Error fetching approved events' });
  }
});
app.post('/api/loadapevents', async (req, res) => {
  try {
    const events = await Event.find({ approved: true });
    res.json({ success: true, events });
  } catch (err) {
    console.error('Error fetching approved events:', err);
  }
});

app.post('/api/getunapprovedvents', async (req, res) => {
  try {
    const events = await Event.find({ approved: { $ne: true } });
    res.json({ success: true, events });
  } catch (err) {
    console.error('Error fetching unapproved events:', err);
   
  }
});