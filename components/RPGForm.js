"use client";

import React, { useState } from "react";
import "./RPGForm.css";

function RPGForm() {
  const [nome, setNome] = useState("");
  const [stamina, setStamina] = useState("");
  const [habilidades, setHabilidades] = useState([]);
  const [classe, setClasse] = useState("");
  const [linkImagem, setLinkImagem] = useState("");
  const [imagemAtual, setImagemAtual] = useState("");
  const [personagens, setPersonagens] = useState([]);

  const handleHabilidades = (e) => {
    const value = e.target.value;

    if (habilidades.includes(value)) {
      setHabilidades(habilidades.filter((hab) => hab !== value));
    } else {
      setHabilidades([...habilidades, value]);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const novoPersonagem = {
      nome,
      stamina,
      habilidades,
      classe,
      imagem: linkImagem,
    };

    setPersonagens([...personagens, novoPersonagem]);
    setImagemAtual(linkImagem);

    setNome("");
    setStamina("");
    setHabilidades([]);
    setClasse("");
    setLinkImagem("");
  };

  const removerPersonagem = (index) => {
    const novaLista = personagens.filter((_, i) => i !== index);
    setPersonagens(novaLista);
  };

  return (
    <div className="container">
      <h1>RPG - Cadastro de Aventureiro</h1>

      <form onSubmit={handleSubmit} className="formulario">

        <div className="imagem-container">
          {imagemAtual && (
            <img src={imagemAtual} alt="Personagem" />
          )}
        </div>

        <div className="campo">
          <label>Nome do Aventureiro (Nickname)</label>
          <input
            type="text"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            required
          />
        </div>

        <div className="campo">
          <label>% de Stamina Atual</label>
          <input
            type="number"
            min="0"
            max="100"
            value={stamina}
            onChange={(e) => setStamina(e.target.value)}
            required
          />
        </div>

        <div className="campo">
          <label>Habilidades de Combate</label>

          <div className="checkbox-group">
            <label>
              <input type="checkbox" value="Zoltraak (Ataque Mágico)" onChange={handleHabilidades} checked={habilidades.includes("Zoltraak (Ataque Mágico)")} />
              Zoltraak (Ataque Magico)
            </label>

            <label>
              <input type="checkbox" value="Corte de Luz (Espada)" onChange={handleHabilidades} checked={habilidades.includes("Corte de Luz (Espada)")} />
              Corte de Luz (Espada)
            </label>

            <label>
              <input type="checkbox" value="Cura Divina" onChange={handleHabilidades} checked={habilidades.includes("Cura Divina")} />
              Cura Divina
            </label>

            <label>
              <input type="checkbox" value="Barreira de Mana" onChange={handleHabilidades} checked={habilidades.includes("Barreira de Mana")} />
              Barreira de Mana
            </label>

            <label>
              <input type="checkbox" value="Fúria de Batalha" onChange={handleHabilidades} checked={habilidades.includes("Fúria de Batalha")} />
              Furia de Batalha
            </label>
          </div>
        </div>

        <div className="campo">
          <label>Sua Classe</label>

          <label>
            <input
              type="radio"
              name="classe"
              value="Mago"
              checked={classe === "Mago"}
              onChange={(e) => setClasse(e.target.value)}
            />
            Mago
          </label>

          <label>
            <input
              type="radio"
              name="classe"
              value="Clérigo"
              checked={classe === "Clérigo"}
              onChange={(e) => setClasse(e.target.value)}
            />
            Clerigo
          </label>

          <label>
            <input
              type="radio"
              name="classe"
              value="Guerreiro"
              checked={classe === "Guerreiro"}
              onChange={(e) => setClasse(e.target.value)}
            />
            Guerreiro
          </label>
        </div>

        <div className="campo">
          <label>Link da Imagem</label>
          <input
            type="text"
            value={linkImagem}
            onChange={(e) => setLinkImagem(e.target.value)}
            required
          />
        </div>

        <button type="submit">Cadastrar Aventureiro</button>
      </form>

      <table className="tabela">
        <thead>
          <tr>
            <th>Nickname</th>
            <th>Stamina</th>
            <th>Classe</th>
            <th>Habilidades</th>
            <th>{"Acao"}</th>
          </tr>
        </thead>
        <tbody>
          {personagens.map((p, index) => (
            <tr key={index}>
              <td>{p.nome}</td>
              <td>{p.stamina}%</td>
              <td>{p.classe}</td>
              <td>{p.habilidades.join(", ")}</td>
              <td>
                <button onClick={() => removerPersonagem(index)}>
                  Remover
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default RPGForm;
