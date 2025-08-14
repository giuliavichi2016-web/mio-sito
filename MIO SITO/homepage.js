7
function toggleMenu() {
      document.getElementById("sidebar").classList.toggle("active");
      document.getElementById("overlay").classList.toggle("active");
    }

    const stepInfo = {
      1: ["Detergente Oleoso", "Rimuove trucco e le impurità che si sono accumulate durante il giorno, primo step della doppia detersione."],
      2: ["Detergente Schiumoso", "Secondo step della doppia detersione, elimina residui e impurità."],
      3: ["Esfoliante", "Rimuove cellule morte, stimola il rinnovamento cellulare e repara la pelle ad assorbire gli altri prodotti."],
      4: ["Tonico", "Bilancia il pH e prepara la pelle ai trattamenti successivi."],
      5: ["Essenza", "Rafforza la barriera cutanea, migliora la texture della pelle e la mantiene idratata."],
      6: ["Siero", "Al suo interno si trova la più alta concentrazione di principi attivi e va scelto in base alle esigenze specifiche della nostra pelle."],
      7: ["Maschera", "Trattamento intensivo per nutrire e idratare. Si utilizza 2/3 volte a settimana."],
      8: ["Contorno occhi", "Idrata e riduce borse e occhiaie, e rallenta la formazione delle rughe."],
      9: ["Crema idratante", "Mantiene la pelle morbida e idratata. Va scelta in base alla nostra tipologia di pelle."],
      10: ["Protezione solare", "Fondamentale per difendere la pelle dai raggi UV, è essenziale applicarla ogni giorno."]
    };

    function showInfo(step) {
      document.getElementById("modalTitle").innerText = stepInfo[step][0];
      document.getElementById("modalText").innerText = stepInfo[step][1];
      document.getElementById("infoModal").style.display = "block";
    }

    function closeModal() {
      document.getElementById("infoModal").style.display = "none";
    }

    window.onclick = function(event) {
      const modal = document.getElementById("infoModal");
      if (event.target == modal) {
        modal.style.display = "none";
      }
    };