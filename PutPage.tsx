import { useEffect, useState } from "react";
import type { Pizza } from "../types/Pizza";
import { apiClient } from "../api/apiClient";
import NavBar from "../helper/NavBar";
import { useParams } from "react-router-dom";
import { Button } from "react-bootstrap";
import { toast } from "react-toastify";

function PutPage() {
  const { id } = useParams();

  const [pizza, setPizza] = useState<Pizza>({
    nev: "",
    leiras: "",
    ar: 0,
    imageUrl: "",
  });

  useEffect(() => {
    apiClient.get(`/pizzak/${id}`).then((res) => setPizza(res.data));
  }, [id]);

  function putPizza() {
    const newPizza: Pizza = {
      nev: pizza.nev,
      leiras: pizza.leiras,
      ar: pizza.ar,
      imageUrl: pizza.imageUrl,
    };

    apiClient
      .put(`/pizzak/${id}`, newPizza)
      .then(() => toast.success("Sikeres put!"));
  }

  return (
    <>
      <NavBar />
      <input
        placeholder="Név"
        type="text"
        onChange={(e) => setPizza({ ...pizza, nev: e.target.value })}
        value={pizza.nev}
      />
      <input
        placeholder="Leirás"
        type="text"
        onChange={(e) => setPizza({ ...pizza, leiras: e.target.value })}
        value={pizza.leiras}
      />
      <input
        placeholder="Ár"
        type="number"
        onChange={(e) => setPizza({ ...pizza, ar: Number(e.target.value) })}
        value={pizza.ar}
      />
      <input
        placeholder="imageUrl"
        type="text"
        onChange={(e) => setPizza({ ...pizza, imageUrl: e.target.value })}
        value={pizza.imageUrl}
      />
      <Button variant="info" onClick={() => putPizza()}>
        Arcot Mos
      </Button>
    </>
  );
}

export default PutPage;
