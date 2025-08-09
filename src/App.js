import './App.css';

function App(props) {
  return (
    <main>
      <div className="Card">
      <img className="profile" src='https://media.istockphoto.com/id/1450790017/photo/smiling-african-woman-photographed-in-a-photo-studio.jpg?s=612x612&w=0&k=20&c=Ctr7Wl3y41ow8bzM9DNuLGRTCWSuEYkTFaS_VCwTWtU=' alt='profile-picture'/>
      <p className='name'>Jessica Randall</p>
      <p className='location'>London, United Kingdom</p>
      <p>"Front-end developer and avid reader"</p>

      <p className='label'>GitHub</p>
      <p className='label'>Frontend Mentor</p>
      <p className='label'>LinkedIn</p>
      <p className='label'>Instagram</p>
      <p className='label'>Twitter</p>
      
    </div>
    </main>
    
  );
}

export default App;
