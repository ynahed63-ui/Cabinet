import { useSelector, useDispatch } from "react-redux";
import { deleteConsultation } from "../Slicers/ConsultationSlice";
import { Link } from "react-router-dom";

export default function Consultations() {
  const consultations = useSelector(state => state.consultations.list);
  const dispatch = useDispatch();

  return (
    <div>
      <h1>Liste des Consultations</h1>

      <Link to="/consultations/ajouter">+ Ajouter une consultation</Link>

      <ul>
        {consultations.map(c => (
          <li key={c.id}>
            {c.date} - {c.patient} - {c.type}
            <button onClick={() => dispatch(deleteConsultation(c.id))}>
              Supprimer
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}