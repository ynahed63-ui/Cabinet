import { useState } from "react";
import { useDispatch } from "react-redux";
import { addConsultation } from "../Slicers/ConsultationSlice";
import { useNavigate } from "react-router-dom";

export default function AjouterConsultation() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    patient: "",
    date: "",
    diagnostic: "",
    type: "Consultation"
  });

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submit = e => {
    e.preventDefault();

    dispatch(addConsultation({ id: Date.now(), ...form }));
    navigate("/consultations");
  };

  return (
    <form onSubmit={submit}>
      <h1>Ajouter une Consultation</h1>

      <input name="patient" placeholder="Patient" onChange={handleChange} />
      <input type="date" name="date" onChange={handleChange} />
      <input name="diagnostic" placeholder="Diagnostic" onChange={handleChange} />

      <select name="type" onChange={handleChange}>
        <option>Consultation</option>
        <option>Contrôle</option>
        <option>Certificat</option>
      </select>

      <button type="submit">Créer</button>
    </form>
  );
}