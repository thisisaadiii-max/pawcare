const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
require('dotenv').config();

const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files (your HTML, CSS, images)
app.use(express.static(path.join(__dirname, 'public')));

// Routes
app.use('/api/volunteer', require('./routes/volunteer'));
app.use('/api/report', require('./routes/report'));
app.use('/api/contact', require('./routes/contact'));
app.use('/api/schedule', require('./routes/schedule'));

// Admin dashboard route
app.get('/admin', async (req, res) => {
  const Volunteer = require('./models/Volunteer');
  const Report = require('./models/Report');
  const Contact = require('./models/Contact');

  const volunteers = await Volunteer.find().sort({ createdAt: -1 });
  const reports = await Report.find().sort({ createdAt: -1 });
  const contacts = await Contact.find().sort({ createdAt: -1 });

  res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <title>Admin Dashboard - PawCare</title>
      <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
    </head>
    <body class="bg-light">
      <nav class="navbar navbar-dark bg-dark px-4">
        <span class="navbar-brand fw-bold">🐾 PawCare Admin</span>
        <a href="/" class="btn btn-outline-light btn-sm">← Back to Site</a>
      </nav>

      <div class="container my-5">

        <!-- Stats -->
        <div class="row text-center mb-5">
          <div class="col-md-4">
            <div class="card shadow p-3 bg-success text-white">
              <h2>${volunteers.length}</h2>
              <p>Volunteers</p>
            </div>
          </div>
          <div class="col-md-4">
            <div class="card shadow p-3 bg-danger text-white">
              <h2>${reports.length}</h2>
              <p>Dog Reports</p>
            </div>
          </div>
          <div class="col-md-4">
            <div class="card shadow p-3 bg-primary text-white">
              <h2>${contacts.length}</h2>
              <p>Contact Messages</p>
            </div>
          </div>
        </div>

        <!-- Volunteers Table -->
        <h4 class="mb-3">🤝 Volunteer Registrations</h4>
        <div class="table-responsive mb-5">
          <table class="table table-bordered table-striped bg-white shadow-sm">
            <thead class="table-dark">
              <tr><th>Name</th><th>Email</th><th>Phone</th><th>Location</th><th>Availability</th><th>Reason</th><th>Date</th></tr>
            </thead>
            <tbody>
              ${volunteers.map(v => `
                <tr>
                  <td>${v.name}</td>
                  <td>${v.email}</td>
                  <td>${v.phone}</td>
                  <td>${v.location}</td>
                  <td>${v.availability}</td>
                  <td>${v.reason || '-'}</td>
                  <td>${new Date(v.createdAt).toLocaleDateString()}</td>
                </tr>`).join('') || '<tr><td colspan="7" class="text-center text-muted">No volunteers yet</td></tr>'}
            </tbody>
          </table>
        </div>

        <!-- Reports Table -->
        <h4 class="mb-3">📍 Dog Reports</h4>
        <div class="table-responsive mb-5">
          <table class="table table-bordered table-striped bg-white shadow-sm">
            <thead class="table-dark">
              <tr><th>Location</th><th>No. of Dogs</th><th>Condition</th><th>Description</th><th>Date</th></tr>
            </thead>
            <tbody>
              ${reports.map(r => `
                <tr>
                  <td>${r.location}</td>
                  <td>${r.numberOfDogs}</td>
                  <td><span class="badge ${r.condition === 'Injured' ? 'bg-danger' : r.condition === 'Hungry' ? 'bg-warning text-dark' : 'bg-success'}">${r.condition}</span></td>
                  <td>${r.description || '-'}</td>
                  <td>${new Date(r.createdAt).toLocaleDateString()}</td>
                </tr>`).join('') || '<tr><td colspan="5" class="text-center text-muted">No reports yet</td></tr>'}
            </tbody>
          </table>
        </div>

        <!-- Contacts Table -->
        <h4 class="mb-3">📞 Contact Messages</h4>
        <div class="table-responsive mb-5">
          <table class="table table-bordered table-striped bg-white shadow-sm">
            <thead class="table-dark">
              <tr><th>Name</th><th>Email</th><th>Message</th><th>Date</th></tr>
            </thead>
            <tbody>
              ${contacts.map(c => `
                <tr>
                  <td>${c.name}</td>
                  <td>${c.email}</td>
                  <td>${c.message}</td>
                  <td>${new Date(c.createdAt).toLocaleDateString()}</td>
                </tr>`).join('') || '<tr><td colspan="4" class="text-center text-muted">No messages yet</td></tr>'}
            </tbody>
          </table>
        </div>

      </div>
    </body>
    </html>
  `);
});

// Connect to MongoDB then start server
const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/pawcare';

mongoose.connect(MONGO_URI)
  .then(() => {
    console.log('✅ Connected to MongoDB');
    app.listen(PORT, () => {
      console.log(`🚀 PawCare server running at http://localhost:${PORT}`);
    });
  })
  .catch(err => {
    console.error('❌ MongoDB connection failed:', err.message);
    process.exit(1);
  });
