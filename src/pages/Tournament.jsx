import { useParams } from "react-router-dom";

export default function Tournament() {
  const { id, subPage } = useParams();
  return (
    <div>
      <h1>Tournament ID: {id}</h1>
      {subPage && <p>SubPage: {subPage}</p>}
    </div>
  );
}
