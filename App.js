import React, { useState, useEffect } from 'react';
import logo from './assets/whisperaid-logo.svg';
import './App.css';
import FeelingScreen from './pages/FeelingScreen';
import HelpTypeScreen from './pages/HelpTypeScreen';
import ConfirmationScreen from './pages/ConfirmationScreen';
import CheckInScreen from './pages/CheckInScreen';
import BackButton from './components/BackButton';
import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

function App() {
  const [currentScreen, setCurrentScreen] = useState('feeling');
  const [screenHistory, setScreenHistory] = useState([]);
  const [sessionId, setSessionId] = useState(null);
  const [requestData, setRequestData] = useState({
    feeling: null,
    helpType: null,
    locationType: 'unknown'
  });
  const [currentLocation, setCurrentLocation] = useState(null);
  const [loading, setLoading] = useState(false);

  // Create a session on mount
  useEffect(() => {
    const createSession = async () => {
      try {
        const response = await axios.post(`${API_BASE_URL}/sessions/create`);
        setSessionId(response.data.sessionId);
      } catch (error) {
        console.error('Failed to create session:', error);
      }
    };
    createSession();
  }, []);

  const handleFeelingSelect = (feeling) => {
    setRequestData({ ...requestData, feeling });
    setScreenHistory((h) => [...h, currentScreen]);
    setCurrentScreen('helpType');
  };

  const handleHelpTypeSelect = async (helpType) => {
    setRequestData({ ...requestData, helpType });
    setLoading(true);

    try {
      setScreenHistory((h) => [...h, currentScreen]);
      const response = await axios.post(`${API_BASE_URL}/requests`, {
        feeling: requestData.feeling,
        helpType,
        locationType: requestData.locationType,
        sessionId,
        location: currentLocation
      });
      setCurrentScreen('confirmation');
    } catch (error) {
      console.error('Failed to submit request:', error);
      alert('Failed to send help request. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleConfirmationComplete = () => {
    setScreenHistory((h) => [...h, currentScreen]);
    setCurrentScreen('checkin');
  };

  const handleCheckInSubmit = async (emotionalState, notes) => {
    try {
      setScreenHistory((h) => [...h, currentScreen]);
      await axios.post(`${API_BASE_URL}/sessions/${sessionId}/checkin`, {
        emotionalState,
        notes
      });
      // Clear session data
      await axios.delete(`${API_BASE_URL}/sessions/${sessionId}`);
      setCurrentScreen('finished');
    } catch (error) {
      console.error('Failed to submit check-in:', error);
    }
  };

  const handleBack = () => {
    setScreenHistory((h) => {
      if (!h || h.length === 0) {
        // no history: go to default
        setCurrentScreen('feeling');
        return [];
      }

      const last = h[h.length - 1];
      setCurrentScreen(last);
      return h.slice(0, -1);
    });
  };

  return (
    <div className="App">
      <div className="logo-bar">
        <img src={logo} alt="Whisper Aid Logo" className="whisperaid-logo" />
        <span className="logo-title">Whisper Aid</span>
      </div>
      <BackButton onBack={handleBack} />
      {currentScreen === 'feeling' && (
        <FeelingScreen onSelect={handleFeelingSelect} />
      )}
      {currentScreen === 'helpType' && (
        <HelpTypeScreen onSelect={handleHelpTypeSelect} loading={loading} onLocationUpdate={setCurrentLocation} />
      )}
      {currentScreen === 'confirmation' && (
        <ConfirmationScreen onComplete={handleConfirmationComplete} onBack={handleBack} />
      )}
      {currentScreen === 'checkin' && (
        <CheckInScreen onSubmit={handleCheckInSubmit} />
      )}
      {currentScreen === 'finished' && (
        <div className="finished-screen">
          <h1>All Clear</h1>
          <p>Your session data has been securely cleared.</p>
          <p>Take care of yourself. You're never alone.</p>
        </div>
      )}
    </div>
  );
}

export default App;
