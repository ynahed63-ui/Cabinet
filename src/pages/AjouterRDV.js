import { useState } from "react";
import { useDispatch } from "react-redux";
import { addRdv } from "../Slicers/RdvSlice";
import { useNavigate } from "react-router-dom";
import './ajouterRdv.css'

export default function AjouterRdv() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    patient: "",
    date: "",
    heure: "",
    motif: "Consultation"
  });

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submit = e => {
    e.preventDefault();

    dispatch(addRdv({ id: Date.now(), ...form }));
    navigate("/rendez-vous");
  };

  return (
    <div className="container" >
    <form onSubmit={submit}>
       
       <div className="column">
      <h1>Ajouter un RDV</h1>
      <input name="patient" placeholder="Patient" onChange={handleChange} id="patient" />
      <input name="date" type="date" onChange={handleChange} id="date" />
      <input name="heure" type="time" onChange={handleChange} id="heure" />
      
      

      <select name="motif" onChange={handleChange} id="motif">
        <option>Consultation</option>
        <option>Contrôle</option>
        <option>Certificat</option>
        <option>Vaccination</option>
        <option>Urgence</option>
      </select>
      

      <button type="submit" id="sub">Créer</button>
      </div>
    </form>
    </div>
  );
}