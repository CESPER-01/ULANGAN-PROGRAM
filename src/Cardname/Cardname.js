import { useEffect, useState } from "react";
import Style from './Cardname.module.css'

function Cardname() {
  const [user, setUser] = useState(null);

  // Ambil data dari API RandomUser
  useEffect(() => {
    fetch("https://randomuser.me/api")
      .then(res => res.json())
      .then(data => setUser(data.results[0]));
  }, []);

  if (!user) return <h2>Loading...</h2>;

  return (
    
    <div className={Style.card}>
      {/* Foto Profil */}
      <img src={user.picture.large} alt="profile" className="profile" />

      {/* Data */}
      <div className={Style.info}>
        <p><strong>Nama:</strong> {user.name.first} {user.name.last}</p>
        <p><strong>City:</strong> {user.location.city}</p>
        <p><strong>Age:</strong> {user.dob.age}</p>
        <p><strong>Phone:</strong> {user.phone}</p>
      </div>
    </div>
  );
}
export default Cardname;