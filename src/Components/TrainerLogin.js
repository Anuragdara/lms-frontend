import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const TrainerLogin = () => {
  const navigate = useNavigate();
  const [trainerId, setTrainerId] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:8084/Trainer/Login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          trName: trainerId,        
          trId: parseInt(password) 
        })
      });

      if (response.ok) {
        const data = await response.json();
        localStorage.setItem("trainerName", data.trName);
        localStorage.setItem("trainerid", data.trId);
        setError('');
        navigate('/trainerpanel');
      } else if(response.status === 403){
        const msg  = await response.text();
        setError( msg || "Your account is INACTIVE please contact ADMIN");
      }else if(response.status === 401)
      {
        setError("Invalid Trainer ID or Password");
      }
      else{
        setError("Login failed!!!");
      }
    } catch (err) {
      console.error("Login failed:", err);
      setError('Something went wrong. Please try again.');
    }
  };

  const handleBack = () => {
    navigate('/');
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.titleLine}>TRAINER</h1>
      <h1 style={styles.titleLin}>LOGIN</h1>
      <form style={styles.form} onSubmit={handleLogin}>
        <input
          type="text"
          placeholder="Trainer ID"
          value={trainerId}
          onChange={(e) => setTrainerId(e.target.value)}
          style={styles.input}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={styles.input}
          required
        />
        {error && <p style={{ color: 'white' }}>{error}</p>}
        <div style={styles.buttonRow}>
          <button type="submit" style={styles.button}>Login</button>
          <button type="button" onClick={handleBack} style={styles.backButton}>Back</button>
        </div>
      </form>
    </div>
  );
};

const styles = {
  container: {
    backgroundImage: "url('/assets/studentbg.png')", // updated background (change if needed)
    backgroundSize: 'cover',
    backgroundRepeat: 'no-repeat',
    backgroundPosition: 'center',
    height: '100vh',
    width: '100vw',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    fontFamily: "'Montserrat', 'Arial Rounded', sans-serif",
  },
  titleLine: {
    fontSize: '60px',
    fontWeight: '800',
    color: '#0A1F44',
    lineHeight: '55px',
    paddingTop: '150px',
    margin: 0,
    textAlign: 'center',
  },
  titleLin: {
    fontSize: '60px',
    fontWeight: '800',
    color: '#0A1F44',
    lineHeight: '55px',
    paddingTop: '2px',
    margin: 0,
    textAlign: 'center',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    marginTop: '20px',
    gap: '10px',
  },
  input: {
    width: '320px',
    height: '50px',
    backgroundColor: '#F6E0B7',
    border: 'none',
    borderRadius: '10px',
    padding: '0 15px',
    fontSize: '16px',
  },
  buttonRow: {
    display: 'flex',
    flexDirection: 'row',
    gap: '10px',
    marginTop: '10px',
  },
  button: {
    width: '100px',
    height: '45px',
    backgroundColor: '#16314F',
    border: 'none',
    color: 'white',
    borderRadius: '10px',
    fontSize: '16px',
    cursor: 'pointer',
  },
  backButton: {
    width: '100px',
    height: '45px',
    backgroundColor: '#16314F',
    border: 'none',
    color: 'white',
    borderRadius: '10px',
    fontSize: '16px',
    cursor: 'pointer',
  }
};

export default TrainerLogin;
