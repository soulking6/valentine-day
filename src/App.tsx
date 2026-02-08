"use client";
import { useState } from "react";


export default function Page() {
  const [noCount, setNoCount] = useState(0);
  const [yesPressed, setYesPressed] = useState(false);
  const yesButtonSize = noCount * 20 + 16;

  
  const handleYesClick = async () => {
    setYesPressed(true);
    console.log("Accepté ! Envoi de l'email en cours...");

    
    const FORMSPREE_ID = "mkovndkj"; 

    try {
      await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: "Bonne nouvelle ! Elle a cliqué sur OUI ! ❤️",
          tentatives_non: noCount 
        }),
      });
      console.log("Email envoyé avec succès !");
    } catch (error) {
      console.error("Erreur lors de l'envoi :", error);
    }
  };

  const handleNoClick = () => {
    setNoCount(noCount + 1);
  };

  const getNoButtonText = () => {
    const phrases = [
      "No", "Are you sure?", "What if I asked really nicely?", "Pretty please",
      "With a chocolate rice cake on top", "What about a matcha frostie",
      "PLEASE POOKIE", "But :*(", "I am going to die", "Yep im dead",
      "ok ur talking to nathan's ghost", "please babe", ":((((",
      "PRETTY PLEASE", "Estoy muerto", "No :(",
    ];
    return phrases[Math.min(noCount, phrases.length - 1)];
  };

  return (
    <div className="-mt-16 flex h-screen flex-col items-center justify-center">
      {yesPressed ? (
        <>
          <img src="https://media.tenor.com/gUiu1zyxfzYAAAAi/bear-kiss-bear-kisses.gif" alt="Bear Kiss" />
          <div className="my-4 text-4xl font-bold">WOOOOOO!!! I love you pookie!! ;))</div>
        </>
      ) : (
        <>
          <img
            className="h-[200px]"
            src="https://gifdb.com/images/high/cute-love-bear-roses-ou7zho5oosxnpo6k.gif"
            alt="Love Bear"
          />
          <h1 className="my-4 text-4xl text-center">Will you be my Valentine?</h1>
          <div className="flex items-center">
            <button
              className="mr-4 rounded bg-green-500 px-4 py-2 font-bold text-white hover:bg-green-700"
              style={{ fontSize: yesButtonSize }}
              onClick={handleYesClick} // On appelle la nouvelle fonction ici
            >
              Yes
            </button>
            <button
              onClick={handleNoClick}
              className="rounded bg-red-500 px-4 py-2 font-bold text-white hover:bg-red-700"
            >
              {noCount === 0 ? "No" : getNoButtonText()}
            </button>
          </div>
        </>
      )}
    </div>
  );
}