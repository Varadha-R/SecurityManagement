// SecurityDashboard.jsx
import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import * as signalR from '@microsoft/signalr';
import { 
  ShieldCheck, Bell, Lock, Smartphone, Mail, CheckCircle, 
  AlertCircle, Activity, RefreshCw, Clock, Server, Shield, 
  Zap, Sparkles, Key, Fingerprint, Globe, Award, Star, Rocket,
  ArrowRight, Send, UserCheck, ShieldOff
} from 'lucide-react';
import { Container, Row, Col, Card, Form, Button, Alert, Badge, Spinner } from 'react-bootstrap';

const API_BASE = 'https://localhost:7089/api/Auth';

const SecurityDashboard = () => {
  const [email, setEmail] = useState('');
  const [otpCode, setOtpCode] = useState('');
  const [step, setStep] = useState(1);
  const [liveFeeds, setLiveFeeds] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [otpResendTimer, setOtpResendTimer] = useState(0);
  const [connectionStatus, setConnectionStatus] = useState('disconnected');
  const [userEmail, setUserEmail] = useState('');
  const timerRef = useRef(null);
  const connectionRef = useRef(null);

  // SignalR Connection
  useEffect(() => {
    const connection = new signalR.HubConnectionBuilder()
      .withUrl("https://localhost:7089/notificationHub")
      .withAutomaticReconnect()
      .configureLogging(signalR.LogLevel.Information)
      .build();

    connectionRef.current = connection;

    connection.start()
      .then(() => {
        console.log("🔗 Real-time connection established");
        setConnectionStatus('connected');
        setLiveFeeds(prev => [{
          id: Date.now(),
          type: "System",
          description: "🟢 Real-time monitoring connection established",
          timestamp: new Date().toLocaleTimeString()
        }, ...prev]);
      })
      .catch(err => {
        console.warn("⚠️ SignalR connection failed:", err);
        setConnectionStatus('disconnected');
        setLiveFeeds(prev => [{
          id: Date.now(),
          type: "Warning",
          description: "⚠️ Real-time connection unavailable - running in offline mode",
          timestamp: new Date().toLocaleTimeString()
        }, ...prev]);
      });

    connection.on("ReceiveNotification", (type, payload) => {
      const notification = {
        id: Date.now(),
        type: type || "Notification",
        description: payload?.message || payload?.description || "Activity detected",
        timestamp: new Date().toLocaleTimeString(),
        ...payload
      };
      setLiveFeeds(prev => [notification, ...prev]);
    });

    return () => {
      if (connectionRef.current) {
        connectionRef.current.off("ReceiveNotification");
        connectionRef.current.stop();
      }
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, []);

  // Resend timer
  useEffect(() => {
    if (otpResendTimer > 0) {
      timerRef.current = setInterval(() => {
        setOtpResendTimer(prev => prev - 1);
      }, 1000);
    } else {
      clearInterval(timerRef.current);
    }
    return () => clearInterval(timerRef.current);
  }, [otpResendTimer]);

  const handleRequestOtp = async (e) => {
    e.preventDefault();
    if (!email) {
      setError('Please enter your email address');
      return;
    }
    
    setLoading(true);
    setError('');
    
    try {
      const response = await axios.post(`${API_BASE}/generate-otp`, { email });
      console.log('OTP Request Response:', response.data);
      
      setUserEmail(email);
      setStep(2);
      setOtpResendTimer(60);
      
      setLiveFeeds(prev => [{
        id: Date.now(),
        type: "OTP Request",
        description: `📧 Verification code sent to ${email}`,
        timestamp: new Date().toLocaleTimeString()
      }, ...prev]);
      
    } catch (error) {
      console.error("Error requesting OTP:", error);
      setError(error.response?.data || 'Failed to send OTP. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    if (!otpCode || otpCode.length !== 6) {
      setError('Please enter a valid 6-digit OTP');
      return;
    }
    
    setLoading(true);
    setError('');
    
    try {
      const response = await axios.post(`${API_BASE}/verify-otp`, { 
        email: userEmail, 
        code: otpCode 
      });
      
      if (response.data.token) {
        setStep(3);
        localStorage.setItem('authToken', response.data.token);
        
        setLiveFeeds(prev => [{
          id: Date.now(),
          type: "Authentication",
          description: `✅ User ${userEmail} successfully authenticated`,
          timestamp: new Date().toLocaleTimeString()
        }, ...prev]);
      }
    } catch (error) {
      console.error("Error verifying OTP:", error);
      setError(error.response?.data || 'Invalid OTP. Please try again.');
      setOtpCode('');
    } finally {
      setLoading(false);
    }
  };

  const handleResendOtp = async () => {
    if (otpResendTimer > 0) return;
    
    setLoading(true);
    setError('');
    
    try {
      await axios.post(`${API_BASE}/generate-otp`, { email: userEmail });
      setOtpResendTimer(60);
      setLiveFeeds(prev => [{
        id: Date.now(),
        type: "OTP Resend",
        description: `🔄 New verification code sent to ${userEmail}`,
        timestamp: new Date().toLocaleTimeString()
      }, ...prev]);
    } catch (error) {
      setError('Failed to resend OTP. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setStep(1);
    setEmail('');
    setOtpCode('');
    setError('');
    setUserEmail('');
    setOtpResendTimer(0);
    localStorage.removeItem('authToken');
  };

  const formatTime = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString('en-US', { 
      hour12: false,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  };

  const getFeedVariant = (type) => {
    switch(type) {
      case 'Authentication': return 'success';
      case 'OTP Request': return 'primary';
      case 'OTP Resend': return 'warning';
      case 'Warning': return 'danger';
      case 'System': return 'info';
      default: return 'secondary';
    }
  };

  const getFeedEmoji = (type) => {
    switch(type) {
      case 'Authentication': return '✅';
      case 'OTP Request': return '📧';
      case 'OTP Resend': return '🔄';
      case 'Warning': return '⚠️';
      case 'System': return '🟢';
      default: return '📌';
    }
  };

  return (
    <div className="min-vh-100 bg-gradient-auth py-4 py-md-5">
      <Container fluid className="px-3 px-md-4">
        
        {/* Header */}
        <Row className="mb-4">
          <Col xs={12} className="text-center text-md-start">
            <div className="d-flex flex-column flex-md-row align-items-center justify-content-between gap-3">
              <div className="d-flex align-items-center gap-3">
                <div className="shield-icon-wrapper">
                  <div className="shield-icon">
                    <ShieldCheck size={32} className="text-white" />
                  </div>
                </div>
                <div>
                  <h1 className="display-6 fw-bold text-gradient mb-0">
                    Secure Gateway Payments Login It is Updated
                  </h1>
                  <p className="text-muted small mb-0">
                    <Sparkles size={14} className="me-1 text-primary" />
                    Multi-factor authentication portal
                  </p>
                </div>
              </div>
              <div className="d-flex align-items-center gap-3">
                <div className={`status-badge ${connectionStatus === 'connected' ? 'status-connected' : 'status-disconnected'}`}>
                  <span className={`status-dot ${connectionStatus === 'connected' ? 'bg-success' : 'bg-warning'}`}></span>
                  <span className="status-text">
                    {connectionStatus === 'connected' ? 'Live' : 'Offline'}
                  </span>
                </div>
                <Badge bg="dark" className="px-3 py-2 border border-primary/20">
                  <Award size={14} className="me-1 text-primary" />
                  <span className="text-gradient-small">Enterprise Grade</span>
                </Badge>
              </div>
            </div>
          </Col>
        </Row>

        {/* Main Content */}
        <Row className="g-4">
          
          {/* Left Column - Authentication */}
          <Col lg={5} xl={4}>
            <Card className="auth-card h-100">
              <Card.Body className="p-4 p-md-5">
                
                {/* Step Indicator */}
                <div className="d-flex justify-content-between align-items-center mb-4">
                  {[1, 2, 3].map((s) => (
                    <React.Fragment key={s}>
                      <div className={`step-circle ${step >= s ? 'step-active' : 'step-inactive'} ${step === s ? 'step-current' : ''}`}>
                        {step > s ? <CheckCircle size={18} /> : s}
                      </div>
                      {s < 3 && (
                        <div className={`step-line ${step > s ? 'step-line-active' : 'step-line-inactive'}`} />
                      )}
                    </React.Fragment>
                  ))}
                </div>

                {/* Step 1: Email Input */}
                {step === 1 && (
                  <Form onSubmit={handleRequestOtp}>
                    <Form.Group className="mb-4">
                      <Form.Label className="text-muted small fw-semibold text-uppercase d-flex align-items-center gap-2">
                        <Mail size={16} />
                        Email Address
                      </Form.Label>
                      <div className="input-group input-group-lg">
                        <span className="input-group-text bg-dark border-secondary">
                          <Mail size={18} className="text-muted" />
                        </span>
                        <Form.Control
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@company.com"
                          required
                          className="bg-dark border-secondary text-light"
                          style={{ borderRadius: '0 10px 10px 0' }}
                        />
                        {email && (
                          <span className="input-group-text bg-dark border-secondary">
                            <CheckCircle size={18} className="text-success" />
                          </span>
                        )}
                      </div>
                    </Form.Group>

                    {error && (
                      <Alert variant="danger" className="d-flex align-items-center gap-2">
                        <AlertCircle size={18} />
                        <span>{error}</span>
                      </Alert>
                    )}

                    <Button
                      type="submit"
                      variant="gradient-primary"
                      size="lg"
                      disabled={loading}
                      className="w-100 py-3 rounded-pill position-relative overflow-hidden"
                    >
                      <span className="d-flex align-items-center justify-content-center gap-2">
                        {loading ? (
                          <>
                            <Spinner animation="border" size="sm" />
                            Sending...
                          </>
                        ) : (
                          <>
                            <Rocket size={20} />
                            Send Verification Code
                            <ArrowRight size={20} />
                          </>
                        )}
                      </span>
                    </Button>

                    <div className="d-flex justify-content-center gap-4 mt-3">
                      <small className="text-muted d-flex align-items-center gap-1">
                        <Shield size={14} className="text-primary" />
                        256-bit encrypted
                      </small>
                      <small className="text-muted d-flex align-items-center gap-1">
                        <Fingerprint size={14} className="text-info" />
                        Biometric ready
                      </small>
                    </div>
                  </Form>
                )}

                {/* Step 2: OTP Verification */}
                {step === 2 && (
                  <Form onSubmit={handleVerifyOtp}>
                    <div className="info-box mb-4">
                      <Smartphone size={20} className="text-primary me-2 flex-shrink-0" />
                      <span className="text-light">
                        Verification code sent to <strong className="text-primary">{userEmail}</strong>
                      </span>
                    </div>

                    <Form.Group className="mb-4">
                      <Form.Label className="text-muted small fw-semibold text-uppercase d-flex align-items-center gap-2">
                        <Lock size={16} />
                        6-Digit Verification Code
                      </Form.Label>
                      <div className="position-relative">
                        <Form.Control
                          type="text"
                          maxLength="6"
                          value={otpCode}
                          onChange={(e) => {
                            const value = e.target.value.replace(/\D/g, '');
                            setOtpCode(value);
                            setError('');
                          }}
                          placeholder="000000"
                          required
                          className="bg-dark border-secondary text-light text-center font-monospace fs-2 py-3"
                          style={{ letterSpacing: '0.5em', borderRadius: '10px' }}
                        />
                        <div className="otp-dots position-absolute top-50 end-0 translate-middle-y me-3">
                          {[...Array(6)].map((_, i) => (
                            <span
                              key={i}
                              className={`otp-dot ${i < otpCode.length ? 'otp-dot-filled' : 'otp-dot-empty'}`}
                            />
                          ))}
                        </div>
                      </div>
                      <div className="d-flex justify-content-between mt-2">
                        <small className="text-muted">Enter the 6-digit code</small>
                        <small className="text-primary font-monospace">{otpCode.length}/6</small>
                      </div>
                    </Form.Group>

                    {error && (
                      <Alert variant="danger" className="d-flex align-items-center gap-2">
                        <AlertCircle size={18} />
                        <span>{error}</span>
                      </Alert>
                    )}

                    <Button
                      type="submit"
                      variant="gradient-success"
                      size="lg"
                      disabled={loading}
                      className="w-100 py-3 rounded-pill"
                    >
                      <span className="d-flex align-items-center justify-content-center gap-2">
                        {loading ? (
                          <>
                            <Spinner animation="border" size="sm" />
                            Verifying...
                          </>
                        ) : (
                          <>
                            <Key size={20} />
                            Verify Identity
                          </>
                        )}
                      </span>
                    </Button>

                    <div className="d-flex justify-content-between align-items-center mt-3">
                      <Button
                        variant="link"
                        onClick={handleResendOtp}
                        disabled={otpResendTimer > 0 || loading}
                        className="text-decoration-none p-0"
                      >
                        {otpResendTimer > 0 ? (
                          <span className="text-muted d-flex align-items-center gap-1">
                            <Clock size={14} />
                            Resend in {otpResendTimer}s
                          </span>
                        ) : (
                          <span className="text-primary d-flex align-items-center gap-1">
                            <RefreshCw size={14} />
                            Resend code
                          </span>
                        )}
                      </Button>
                      <Button
                        variant="link"
                        onClick={handleReset}
                        className="text-decoration-none text-muted p-0"
                      >
                        Change email
                      </Button>
                    </div>
                  </Form>
                )}

                {/* Step 3: Success */}
                {step === 3 && (
                  <div className="text-center py-4">
                    <div className="success-icon-wrapper mx-auto mb-4">
                      <div className="success-icon">
                        <CheckCircle size={48} className="text-white" />
                      </div>
                    </div>
                    <h3 className="text-gradient-success fw-bold mb-2">
                      Authentication Successful!
                    </h3>
                    <p className="text-muted mb-4">
                      You have been securely verified as <br />
                      <strong className="text-light">{userEmail}</strong>
                    </p>
                    <div className="session-badge mx-auto mb-4">
                      <Shield size={14} className="me-2" />
                      <span>Session token generated & encrypted</span>
                      <Star size={14} className="ms-2 text-warning" />
                    </div>
                    <Button
                      variant="outline-light"
                      onClick={handleReset}
                      className="px-5 py-2 rounded-pill"
                    >
                      Sign Out
                    </Button>
                  </div>
                )}
              </Card.Body>
            </Card>
          </Col>

          {/* Right Column - Live Feed */}
          <Col lg={7} xl={8}>
            <Card className="feed-card h-100">
              <Card.Body className="p-4 p-md-5 d-flex flex-column">
                {/* Feed Header */}
                <div className="d-flex align-items-center justify-content-between mb-4 pb-3 border-bottom border-secondary">
                  <div className="d-flex align-items-center gap-3">
                    <div className="feed-icon-wrapper">
                      <Bell size={20} className="text-warning" />
                    </div>
                    <div>
                      <h5 className="fw-bold mb-0 text-gradient-warning">
                        Activity Stream
                      </h5>
                      <small className="text-muted">Real-time security events</small>
                    </div>
                  </div>
                  <div className="d-flex align-items-center gap-3">
                    <Badge 
                      bg={connectionStatus === 'connected' ? 'success' : 'warning'} 
                      className="px-3 py-2 d-flex align-items-center gap-1"
                    >
                      <span className={`status-dot-sm ${connectionStatus === 'connected' ? 'bg-success' : 'bg-warning'}`}></span>
                      {connectionStatus === 'connected' ? 'Live' : 'Offline'}
                    </Badge>
                    <Badge bg="dark" className="px-3 py-2 font-monospace text-info border border-info/20">
                      {liveFeeds.length}
                    </Badge>
                  </div>
                </div>

                {/* Feed Items */}
                <div className="feed-container flex-grow-1">
                  {liveFeeds.length === 0 ? (
                    <div className="text-center py-5">
                      <Activity size={48} className="text-secondary mb-3" />
                      <p className="text-muted mb-0">No activity detected</p>
                      <small className="text-muted">Waiting for authentication events...</small>
                    </div>
                  ) : (
                    liveFeeds.map((feed, index) => (
                      <div
                        key={feed.id}
                        className={`feed-item ${index < 3 ? 'feed-item-new' : ''}`}
                        style={{ animationDelay: `${index * 0.05}s` }}
                      >
                        <div className="d-flex align-items-start gap-3">
                          <div className="feed-item-emoji">{getFeedEmoji(feed.type)}</div>
                          <div className="flex-grow-1 min-w-0">
                            <div className="d-flex align-items-center gap-2 flex-wrap">
                              <Badge bg={getFeedVariant(feed.type)} className="text-uppercase" style={{ fontSize: '0.6rem' }}>
                                {feed.type || 'Info'}
                              </Badge>
                              <small className="text-muted font-monospace">
                                {formatTime(feed.id)}
                              </small>
                            </div>
                            <p className="text-light mb-0 mt-1 text-truncate">
                              {feed.description || 'Activity recorded'}
                            </p>
                          </div>
                          {feed.type === 'Authentication' && (
                            <CheckCircle size={16} className="text-success flex-shrink-0" />
                          )}
                          {feed.type === 'Warning' && (
                            <AlertCircle size={16} className="text-warning flex-shrink-0" />
                          )}
                        </div>
                      </div>
                    ))
                  )}
                </div>

                {/* Feed Footer */}
                <div className="mt-3 pt-3 border-top border-secondary d-flex flex-wrap justify-content-between align-items-center">
                  <div className="d-flex align-items-center gap-3">
                    <small className="text-muted d-flex align-items-center gap-1">
                      <span className="status-dot-xs bg-success"></span>
                      Encrypted
                    </small>
                    <small className="text-muted d-flex align-items-center gap-1">
                      <span className="status-dot-xs bg-info"></span>
                      Real-time
                    </small>
                    <small className="text-muted d-flex align-items-center gap-1">
                      <Globe size={12} className="text-primary" />
                      Global
                    </small>
                  </div>
                  <small className="text-warning d-flex align-items-center gap-1">
                    <Zap size={12} />
                    <span className="font-monospace">{liveFeeds.length} events</span>
                  </small>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>

      {/* Custom CSS */}
      <style jsx>{`
        .bg-gradient-auth {
          background: linear-gradient(135deg, #0a0e1a 0%, #1a1040 50%, #0d1b2a 100%);
          min-height: 100vh;
        }

        .shield-icon-wrapper {
          position: relative;
          display: inline-block;
        }

        .shield-icon {
          padding: 12px;
          background: linear-gradient(135deg, #7c3aed, #06b6d4);
          border-radius: 16px;
          box-shadow: 0 8px 32px rgba(124, 58, 237, 0.3);
        }

        .text-gradient {
          background: linear-gradient(135deg, #a78bfa, #22d3ee);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .text-gradient-small {
          background: linear-gradient(135deg, #a78bfa, #22d3ee);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .text-gradient-success {
          background: linear-gradient(135deg, #34d399, #22d3ee);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .text-gradient-warning {
          background: linear-gradient(135deg, #fbbf24, #fb923c);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .status-badge {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 8px 16px;
          background: rgba(255, 255, 255, 0.05);
          backdrop-filter: blur(10px);
          border-radius: 50px;
          border: 1px solid rgba(255, 255, 255, 0.1);
        }

        .status-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          display: inline-block;
          animation: pulse 2s infinite;
        }

        .status-dot-sm {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          display: inline-block;
        }

        .status-dot-xs {
          width: 4px;
          height: 4px;
          border-radius: 50%;
          display: inline-block;
        }

        .status-text {
          font-size: 0.75rem;
          font-weight: 600;
          color: rgba(255, 255, 255, 0.7);
        }

        .auth-card {
          background: rgba(15, 23, 42, 0.7);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.05);
          border-radius: 24px;
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
          transition: all 0.3s ease;
        }

        .auth-card:hover {
          border-color: rgba(124, 58, 237, 0.2);
          box-shadow: 0 25px 50px -12px rgba(124, 58, 237, 0.2);
        }

        .feed-card {
          background: rgba(15, 23, 42, 0.7);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.05);
          border-radius: 24px;
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
          transition: all 0.3s ease;
          min-height: 500px;
        }

        .feed-card:hover {
          border-color: rgba(6, 182, 212, 0.2);
          box-shadow: 0 25px 50px -12px rgba(6, 182, 212, 0.2);
        }

        .step-circle {
          width: 44px;
          height: 44px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          font-size: 14px;
          transition: all 0.4s ease;
        }

        .step-active {
          background: linear-gradient(135deg, #7c3aed, #06b6d4);
          color: white;
          box-shadow: 0 4px 15px rgba(124, 58, 237, 0.3);
          transform: scale(1.05);
        }

        .step-current {
          box-shadow: 0 0 0 4px rgba(124, 58, 237, 0.2);
        }

        .step-inactive {
          background: rgba(255, 255, 255, 0.05);
          color: rgba(255, 255, 255, 0.3);
          border: 1px solid rgba(255, 255, 255, 0.05);
        }

        .step-line {
          flex: 1;
          height: 2px;
          margin: 0 4px;
          transition: all 0.4s ease;
        }

        .step-line-active {
          background: linear-gradient(90deg, #7c3aed, #06b6d4);
        }

        .step-line-inactive {
          background: rgba(255, 255, 255, 0.05);
        }

        .info-box {
          display: flex;
          align-items: center;
          padding: 12px 16px;
          background: rgba(124, 58, 237, 0.1);
          border: 1px solid rgba(124, 58, 237, 0.2);
          border-radius: 12px;
        }

        .otp-dots {
          display: flex;
          gap: 4px;
        }

        .otp-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          transition: all 0.3s ease;
        }

        .otp-dot-filled {
          background: #06b6d4;
          box-shadow: 0 0 10px rgba(6, 182, 212, 0.3);
        }

        .otp-dot-empty {
          background: rgba(255, 255, 255, 0.1);
        }

        .success-icon-wrapper {
          position: relative;
          display: inline-block;
        }

        .success-icon {
          width: 80px;
          height: 80px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, #34d399, #22d3ee);
          border-radius: 50%;
          box-shadow: 0 8px 32px rgba(52, 211, 153, 0.3);
          animation: bounce 2s infinite;
        }

        .session-badge {
          display: inline-flex;
          align-items: center;
          padding: 8px 20px;
          background: rgba(52, 211, 153, 0.1);
          border: 1px solid rgba(52, 211, 153, 0.2);
          border-radius: 50px;
          color: #34d399;
          font-size: 0.75rem;
        }

        .feed-container {
          max-height: 400px;
          overflow-y: auto;
          padding-right: 8px;
        }

        .feed-container::-webkit-scrollbar {
          width: 4px;
        }

        .feed-container::-webkit-scrollbar-track {
          background: transparent;
        }

        .feed-container::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.1);
          border-radius: 10px;
        }

        .feed-item {
          padding: 12px 16px;
          margin-bottom: 8px;
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid rgba(255, 255, 255, 0.03);
          border-radius: 12px;
          transition: all 0.3s ease;
          animation: slideIn 0.3s ease-out both;
        }

        .feed-item:hover {
          background: rgba(255, 255, 255, 0.05);
          border-color: rgba(255, 255, 255, 0.08);
          transform: translateX(4px);
        }

        .feed-item-new {
          animation: slideIn 0.4s ease-out both;
        }

        .feed-item-emoji {
          font-size: 1.2rem;
          line-height: 1;
        }

        .feed-icon-wrapper {
          padding: 8px;
          background: rgba(251, 191, 36, 0.1);
          border-radius: 12px;
          border: 1px solid rgba(251, 191, 36, 0.2);
        }

        /* Button variants */
        .btn-gradient-primary {
          background: linear-gradient(135deg, #7c3aed, #06b6d4);
          border: none;
          color: white;
          transition: all 0.3s ease;
        }

        .btn-gradient-primary:hover:not(:disabled) {
          background: linear-gradient(135deg, #6d28d9, #0891b2);
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(124, 58, 237, 0.3);
          color: white;
        }

        .btn-gradient-primary:disabled {
          opacity: 0.6;
        }

        .btn-gradient-success {
          background: linear-gradient(135deg, #34d399, #22d3ee);
          border: none;
          color: white;
          transition: all 0.3s ease;
        }

        .btn-gradient-success:hover:not(:disabled) {
          background: linear-gradient(135deg, #10b981, #06b6d4);
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(52, 211, 153, 0.3);
          color: white;
        }

        .btn-gradient-success:disabled {
          opacity: 0.6;
        }

        /* Animations */
        @keyframes pulse {
          0%, 100% {
            opacity: 1;
          }
          50% {
            opacity: 0.3;
          }
        }

        @keyframes bounce {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-8px);
          }
        }

        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateY(-10px) scale(0.95);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        /* Responsive adjustments */
        @media (max-width: 768px) {
          .auth-card {
            border-radius: 16px;
          }
          
          .feed-card {
            border-radius: 16px;
            min-height: 400px;
          }

          .step-circle {
            width: 36px;
            height: 36px;
            font-size: 12px;
          }

          .display-6 {
            font-size: 1.5rem;
          }
        }

        @media (max-width: 576px) {
          .auth-card .card-body {
            padding: 1.5rem !important;
          }
          
          .feed-card .card-body {
            padding: 1.5rem !important;
          }
        }
      `}</style>
    </div>
  );
};

export default SecurityDashboard;