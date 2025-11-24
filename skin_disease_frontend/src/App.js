import React, { useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';

import Navbar from './components/Navbar';

import HomePage from './pages/Homepage';
import Metadata from './pages/metadata';
import Upload from './pages/Upload';
import Result from './pages/Result';
import Remedies from './pages/remedies';
import Feedback from './pages/Feedback';

function App() {
  const [loggedInUser, setLoggedInUser] = useState(null);
  const location = useLocation();

  return (
    <>
      {/* Navbar always visible, pass login info */}
      <Navbar loggedInUser={loggedInUser} />

      <Routes>
        <Route
          path="/"
          element={
            <HomePage
              loggedInUser={loggedInUser}
              setLoggedInUser={setLoggedInUser}
            />
          }
        />
        <Route path="/metadata" element={<Metadata />} />
        <Route path="/upload" element={<Upload />} />
        <Route path="/result" element={<Result />} />
        <Route
          path="/remedies"
          element={
            <Remedies
              loggedInUserEmail={loggedInUser?.email || null}
            />
          }
        />
        <Route
          path="/feedback"
          element={
            <Feedback
              loggedInUser={loggedInUser}
              setLoggedInUser={setLoggedInUser}
            />
          }
        />
      </Routes>
    </>
  );
}

export default App;
