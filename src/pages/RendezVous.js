import { useSelector, useDispatch } from "react-redux";
import { deleteRdv } from "../Slicers/RdvSlice";
import { Link } from "react-router-dom";

export default function RendezVous() {
  const rdvs = useSelector(state => state.rdv.list);
  const dispatch = useDispatch();

  return (
    <div>
      <h1>Gestion des RDV</h1>

      <Link to="/rendez-vous/ajouter">+ Ajouter un RDV</Link>

      <ul>
        {rdvs.map(r => (
          <li key={r.id}>
            {r.date} - {r.patient} - {r.motif}
            <button onClick={() => dispatch(deleteRdv(r.id))}>Supprimer</button>
          </li>
        ))}
      </ul>
    </div>
  );
}