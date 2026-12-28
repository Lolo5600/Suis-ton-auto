import "./style.css";
import "leaflet/dist/leaflet.css";
import Chart from "chart.js/auto";
import L from "leaflet";

document.querySelector("#app").innerHTML = `
  <div class="app-container">


    <aside class="sidebar">
      <div class="brand">
        <div class="brand-icon">🚗</div>
        <div>
          <h1>Suis ton auto</h1>
          <span>GESTION AUTOMOBILE</span>
        </div>
      </div>

      <nav class="navigation">
        <p class="nav-title">MENU PRINCIPAL</p>
        <a href="#" class="nav-link active"><span>▦</span> Tableau de bord</a>
       <a href="#vehicleSection" class="nav-link"><span>🚘</span> Mon véhicule</a>
        <a href="#fuelSection" class="nav-link" id="fuelNavigation">
  <span>⛽</span> Carburant
</a>
        <a href="#tripsSection" class="nav-link"><span>📍</span> Mes trajets</a>
        <a href="#" class="nav-link"><span>📊</span> Statistiques</a>

        <p class="nav-title">APPLICATION</p>
        <a href="#" class="nav-link"><span>⚙</span> Paramètres</a>
      </nav>

      <div class="sidebar-footer">
        <span>SUIS TON AUTO</span>
        <small>Version 1.0 By Lorenzo</small>
      </div>
    </aside>

    <main class="main-content">

      <header class="topbar">
     <div class="topbar-status">
  <span class="status-dot"></span>
  Mon espace automobile

  <button type="button" class="theme-button" id="openThemePicker">
    🎨 Personnaliser le thème
  </button>
 <div class="theme-picker" id="themePicker" hidden>
<div class="theme-picker-header">
  <p>Choisir un thème</p>
  <button type="button" id="closeThemePicker">Fermer</button>
</div>

  <div class="theme-options">
    <button type="button" class="theme-option" data-theme="green" title="Vert">
      <span style="background:#22c55e"></span>
    </button>

    <button type="button" class="theme-option" data-theme="blue" title="Bleu">
      <span style="background:#3b82f6"></span>
    </button>

    <button type="button" class="theme-option" data-theme="lightblue" title="Bleu clair">
      <span style="background:#38bdf8"></span>
    </button>

    <button type="button" class="theme-option" data-theme="red" title="Rouge">
      <span style="background:#ef4444"></span>
    </button>

    <button type="button" class="theme-option" data-theme="pink" title="Rose">
      <span style="background:#ec4899"></span>
    </button>

  </div>
</div>
      </header>

      <section class="welcome-section">
        <div>
          <p class="section-label">BIENVENUE SUR SUIS TON AUTO</p>
          <h2>Gardez un œil sur votre véhicule.</h2>
          <p>
            Retrouvez vos trajets, votre consommation
            et toutes vos dépenses automobiles.
          </p>
        </div>
      </section>

 <section class="vehicle-section" id="vehicleSection">

        <div class="section-heading">
          <div>
            <p class="section-label">MON AUTOMOBILE</p>
            <h2>Mon véhicule</h2>
          </div>

          <button class="secondary-button" id="addVehicle">
            + Ajouter mon véhicule
          </button>
        </div>

        <div class="vehicle-card" id="vehicleCard">
          <div class="vehicle-placeholder">🚘</div>

          <div class="vehicle-information">
            <span class="vehicle-tag">VÉHICULE PRINCIPAL</span>
            <h3>Aucun véhicule enregistré</h3>
            <p>
              Ajoutez votre véhicule pour commencer
              à suivre vos informations automobiles.
            </p>
            <button class="primary-button" id="addVehicleCard">
              Ajouter mon véhicule
            </button>
          </div>
        </div>

      </section>

      <section class="statistics-section">

        <div class="section-heading">
          <div>
            <p class="section-label">VOTRE ACTIVITÉ</p>
            <h2>Vue d'ensemble</h2>
          </div>
        </div>

        <div class="statistics-grid">

          <article class="stat-card">
            <div class="stat-card-header">
              <span>KILOMÉTRAGE</span>
              <span class="stat-icon">🛣️</span>
            </div>
            <h3 id="dashboardMileage">-- km</h3>
            <p>Kilométrage actuel</p>
          </article>

          <article class="stat-card">
            <div class="stat-card-header">
              <span>CONSOMMATION</span>
              <span class="stat-icon">⛽</span>
            </div>
            <h3 id="averageConsumption">-- L/100 km</h3>
            <p>Consommation moyenne</p>
          </article>

          <article class="stat-card">
            <div class="stat-card-header">
              <span>CARBURANT</span>
              <span class="stat-icon">💶</span>
            </div>
            <h3 id="fuelExpenses">0,00 €</h3>
            <p>Dépenses de carburant</p>
          </article>

          <article class="stat-card">
            <div class="stat-card-header">
              <span>TRAJETS</span>
              <span class="stat-icon">📍</span>
            </div>
            <h3>0</h3>
            <p>Trajets enregistrés</p>
          </article>

        </div>
      </section>




<section class="fuel-section" id="fuelSection">

  <div class="section-heading">
    <div>
      <p class="section-label">SUIVI DU CARBURANT</p>
      <h2>Mes pleins</h2>
    </div>

    <button class="primary-button" id="addFuel">
      + Ajouter un plein
    </button>
  </div>

  <div class="fuel-history" id="fuelHistory">
    <div class="empty-state">
      <div class="empty-icon">⛽</div>
      <h3>Aucun plein enregistré</h3>
      <p>
        Ajoutez votre premier plein pour commencer
        à suivre vos dépenses de carburant.
      </p>
    </div>
  </div>


<!-- STATISTIQUES MENSUELLES -->
<div class="monthly-statistics">

  <div class="monthly-header">
    <div>
      <p class="section-label">VOTRE BILAN AUTOMOBILE</p>
      <h2>Statistiques mensuelles</h2>
      <p class="monthly-subtitle">Retrouvez les chiffres de votre véhicule mois par mois.</p>
    </div>




    
    <div class="monthly-filter">
      <label for="monthlyMonth">Période</label>
      <input type="month" id="monthlyMonth">
    </div>
  </div>

  <div class="monthly-main-card">
    <div class="monthly-card-heading">
      <span class="monthly-icon">⛽</span>
      <span>Dépenses en carburant</span>
    </div>

    <strong id="monthlyFuelExpenses">0,00 €</strong>
    <p>Total dépensé sur le mois sélectionné</p>
  </div>

  <div class="monthly-secondary-grid">

    <div class="monthly-info-card">
      <div class="monthly-info-heading">
        <span>🛣️</span>
        <span>Distance parcourue</span>
      </div>
      <strong id="monthlyDistance">-- km</strong>
      <p>Sur le mois sélectionné</p>
    </div>

    <div class="monthly-info-card">
      <div class="monthly-info-heading">
        <span>🚗</span>
        <span>Kilométrage du véhicule</span>
      </div>
      <strong id="monthlyMileage">-- km</strong>
      <p>Dernier relevé du mois</p>
    </div>

    <div class="monthly-info-card monthly-liters-card">
      <div class="monthly-info-heading">
        <span>🧪</span>
        <span>Carburant acheté</span>
      </div>
      <strong id="monthlyLiters">0 L</strong>
      <p>Quantité totale achetée</p>
    </div>

  </div>

</div>  <!-- fermeture de monthly-statistics -->

<!-- INSÈRE LE GRAPHIQUE ICI -->
<div class="consumption-chart-section">

  <div class="section-heading">
    <div>
      <p class="section-label">SUIVI DE VOTRE CONSOMMATION</p>
      <h2>Évolution de la consommation</h2>
    </div>
  </div>

  <div class="consumption-chart-card">
    <div class="chart-summary">
      <span>Consommation moyenne</span>
      <strong id="chartAverage">-- L/100 km</strong>
    </div>

    <div class="chart-container">
      <canvas id="consumptionChart"></canvas>
    </div>
  </div>

</div>



</section>






     
<section class="trips-section" id="tripsSection">
  <div class="section-heading">
    <div>
      <p class="section-label">DÉPLACEMENTS</p>
      <h2>Mes trajets</h2>
    </div>
  </div>

  <div class="trip-tracking-card">
    <div class="trip-tracking-header">
      <div>
        <h3>Suivi GPS</h3>
        <p id="tripStatus">Aucun trajet en cours</p>
      </div>
      <span class="trip-gps-icon">📍</span>
    </div>

    <div class="trip-live-stats">
      <div>
        <span>Distance</span>
        <strong id="tripDistance">0,00 km</strong>
      </div>
      <div>
        <span>Durée</span>
        <strong id="tripDuration">00:00:00</strong>
      </div>
    </div>

    <div class="trip-buttons">
      <button type="button" class="primary-button" id="startTrip">
        Démarrer un trajet
      </button>
      <button type="button" class="cancel-button" id="stopTrip" disabled>
        Terminer le trajet
      </button>
    </div>
  </div>

  <div class="trip-map-card">
    <div id="tripMap"></div>
  </div>

  <div class="section-heading trip-history-heading">
    <div>
      <p class="section-label">VOS DÉPLACEMENTS</p>
      <h2>Historique des trajets</h2>
    </div>
  </div>

<div class="trip-month-filter">
  <label for="tripMonth">Mois des trajets</label>
  <input type="month" id="tripMonth">
</div>

<!-- STATISTIQUES MENSUELLES DES TRAJETS -->
<div class="trip-monthly-stats">

  <div class="trip-monthly-card">
    <span>Nombre de trajets</span>
    <strong id="monthlyTripCount">0</strong>
  </div>

  <div class="trip-monthly-card">
    <span>Distance totale</span>
    <strong id="monthlyTripDistance">0 km</strong>
  </div>

  <div class="trip-monthly-card">
    <span>Distance moyenne</span>
    <strong id="monthlyTripAverage">0 km</strong>
  </div>

  <div class="trip-monthly-card">
    <span>Durée totale</span>
    <strong id="monthlyTripDuration">00 h 00 min</strong>
  </div>

  <div class="trip-monthly-card">
    <span>Durée moyenne</span>
    <strong id="monthlyTripAverageDuration">00 min</strong>
  </div>

  <div class="trip-monthly-card">
    <span>Coût total estimé</span>
    <strong id="monthlyTripFuelCost">0,00 €</strong>
  </div>

  
</div>
  <div id="tripHistory">
    <div class="empty-state">
      <div class="empty-icon">📍</div>
      <h3>Aucun trajet enregistré</h3>
      <p>Vos prochains déplacements apparaîtront ici.</p>
    </div>


    
  </div>
</section>


      <footer class="app-footer">
        © 2026 Suis ton auto - Tous droits réservés.
      </footer>

    </main>
  </div>






  <!-- FORMULAIRE VEHICULE -->
  <div class="modal-overlay" id="vehicleModal" hidden>

    <div class="vehicle-modal">

      <div class="modal-header">
        <div>
          <p class="section-label">MON AUTOMOBILE</p>
          <h2 id="modalTitle">Ajouter mon véhicule</h2>
        </div>

        <button type="button" class="close-modal" id="closeModal" aria-label="Fermer">
          ×
        </button>
      </div>

      <form id="vehicleForm">

        <div class="form-grid">

          <div class="form-group">
            <label for="vehicleBrand">Marque *</label>
         <select id="vehicleBrand" required>
  <option value="">Choisir une marque</option>
  <option value="Peugeot">Peugeot</option>
  <option value="Renault">Renault</option>
  <option value="Citroën">Citroën</option>
  <option value="Dacia">Dacia</option>
  <option value="Volkswagen">Volkswagen</option>
  <option value="Audi">Audi</option>
  <option value="BMW">BMW</option>
  <option value="Mercedes-Benz">Mercedes-Benz</option>
  <option value="Toyota">Toyota</option>
  <option value="Ford">Ford</option>
  <option value="Opel">Opel</option>
  <option value="Fiat">Fiat</option>
  <option value="Hyundai">Hyundai</option>
  <option value="Kia">Kia</option>
  <option value="Nissan">Nissan</option>
  <option value="Tesla">Tesla</option>
  <option value="Volvo">Volvo</option>
  <option value="Autre">Autre</option>
</select>
          </div>

          <div class="form-group">
            <label for="vehicleModel">Modèle *</label>
            <select id="vehicleModel" required disabled>
  <option value="">Choisissez d'abord une marque</option>
</select>
          </div>

          <div class="form-group">
            <label for="vehicleYear">Année *</label>
            <input
              type="number"
              id="vehicleYear"
              placeholder="Ex : 2020"
              min="1900"
              max="${new Date().getFullYear()}"
              required
            >
          </div>

          <div class="form-group">
            <label for="vehicleFuel">Carburant *</label>
            <select id="vehicleFuel" required>
              <option value="">Choisir</option>
              <option value="Essence">Essence</option>
              <option value="Diesel">Diesel</option>
              <option value="Hybride">Hybride</option>
              <option value="Hybride rechargeable">Hybride rechargeable</option>
              <option value="Électrique">Électrique</option>
              <option value="GPL">GPL</option>
              <option value="Autre">Autre</option>
            </select>
          </div>

          <div class="form-group">
            <label for="vehicleEngine">Motorisation</label>
            <select id="vehicleEngine" disabled>
              <option value="">Choisissez d'abord un modèle</option>
            </select>
          </div>

          <div class="form-group">
            <label for="vehicleMileage">Kilométrage actuel *</label>
            <input
              type="number"
              id="vehicleMileage"
              placeholder="Ex : 85000"
              min="0"
              step="1"
              required
            >
          </div>

        </div>

        <p class="form-note">* Champs obligatoires</p>

        <div class="modal-actions">
          <button type="button" class="cancel-button" id="cancelModal">
            Annuler
          </button>

          <button type="submit" class="primary-button">
            Enregistrer mon véhicule
          </button>
        </div>

          </form>

    </div>
  </div>

  <!-- FORMULAIRE CARBURANT -->
  <div class="modal-overlay" id="fuelModal" hidden>

    <div class="vehicle-modal">

      <div class="modal-header">
        <div>
          <p class="section-label">SUIVI DU CARBURANT</p>
          <h2>Ajouter un plein</h2>
        </div>

        <button type="button" class="close-modal" id="closeFuelModal">
          ×
        </button>
      </div>

      <form id="fuelForm">

        <div class="form-grid">

          <div class="form-group">
            <label for="fuelDate">Date du plein *</label>
            <input type="date" id="fuelDate" required>
          </div>

          <div class="form-group">
            <label for="fuelMileage">Kilométrage *</label>
            <input type="number" id="fuelMileage"
              min="0" step="1" placeholder="Ex : 85600" required>
          </div>

          <div class="form-group">
            <label for="fuelLiters">Quantité de carburant (L) *</label>
            <input type="number" id="fuelLiters"
              min="0.01" step="0.01" placeholder="Ex : 42.50" required>
          </div>

          <div class="form-group">
            <label for="fuelTotal">Montant total (€) *</label>
            <input type="number" id="fuelTotal"
              min="0.01" step="0.01" placeholder="Ex : 75.20" required>
          </div>

          <div class="form-group">
            <label for="fuelPrice">Prix au litre</label>
            <input type="text" id="fuelPrice" value="-- € / L" disabled>
          </div>

          <div class="form-group">
            <label for="fuelFullTank">Plein effectué</label>
            <select id="fuelFullTank">
              <option value="yes">Oui, réservoir rempli</option>
              <option value="no">Non, plein partiel</option>
            </select>
          </div>

        </div>

        <p class="form-note">
          * Champs obligatoires. Le prix au litre est calculé automatiquement.
        </p>

        <div class="modal-actions">
          <button type="button" class="cancel-button" id="cancelFuelModal">
            Annuler
          </button>

          <button type="submit" class="primary-button">
            Enregistrer le plein
          </button>
        </div>

      </form>

    </div>
  </div>
`;

// ========================================
// GESTION DU VEHICULE
// ========================================

const STORAGE_KEY = "suisTonAuto_vehicle";

const vehicleEngines = {
  Renault: {
    Clio: [
      "1.2 16V",
      "1.2 TCe",
      "0.9 TCe",
      "1.0 SCe",
      "1.0 TCe",
      "1.5 dCi",
      "1.5 Blue dCi",
      "1.6 E-Tech",
    ],
    "Clio 2": ["1.2", "1.2 16V", "1.4 16V", "1.6 16V", "1.5 dCi", "1.9 dTi"],
    "Clio 3": [
      "1.2 16V",
      "1.2 TCe",
      "1.4 16V",
      "1.6 16V",
      "1.5 dCi",
      "1.9 dCi",
    ],
    "Clio 4": [
      "0.9 TCe",
      "1.2 16V",
      "1.2 TCe",
      "1.5 dCi",
      "1.5 Blue dCi",
      "1.6 RS",
    ],
    "Clio 5": [
      "1.0 SCe",
      "1.0 TCe",
      "1.0 TCe GPL",
      "1.5 Blue dCi",
      "1.6 E-Tech",
    ],
    Twingo: ["1.0 SCe", "0.9 TCe"],
    "Twingo 2": ["1.2 16V", "1.2 TCe", "1.5 dCi"],
    "Twingo 3": ["1.0 SCe", "0.9 TCe"],
    Mégane: ["1.4 TCe", "1.5 dCi", "1.6 16V", "1.9 dCi", "2.0 dCi"],
    "Mégane 2": [
      "1.4 16V",
      "1.6 16V",
      "2.0 16V",
      "1.5 dCi",
      "1.9 dCi",
      "2.0 dCi",
    ],
    "Mégane 3": [
      "1.2 TCe",
      "1.4 TCe",
      "1.6 16V",
      "1.5 dCi",
      "1.6 dCi",
      "1.9 dCi",
      "2.0 dCi",
    ],
    "Mégane 4": [
      "1.2 TCe",
      "1.3 TCe",
      "1.5 dCi",
      "1.5 Blue dCi",
      "1.6 dCi",
      "1.7 Blue dCi",
      "E-Tech",
    ],
    Scénic: [
      "1.2 TCe",
      "1.3 TCe",
      "1.5 dCi",
      "1.6 dCi",
      "1.7 Blue dCi",
      "1.9 dCi",
    ],
    "Grand Scénic": [
      "1.2 TCe",
      "1.3 TCe",
      "1.5 dCi",
      "1.6 dCi",
      "1.7 Blue dCi",
      "1.9 dCi",
    ],
    Captur: [
      "0.9 TCe",
      "1.2 TCe",
      "1.3 TCe",
      "1.5 dCi",
      "1.5 Blue dCi",
      "E-Tech",
    ],
    Kadjar: ["1.2 TCe", "1.3 TCe", "1.5 dCi", "1.6 dCi", "1.7 Blue dCi"],
    Austral: ["1.2 E-Tech", "1.3 TCe mild hybrid"],
    Arkana: ["1.3 TCe", "1.6 E-Tech"],
    Koleos: ["2.0 dCi", "2.0 Blue dCi", "2.5 16V"],
    Espace: ["1.6 dCi", "1.8 TCe", "2.0 dCi", "2.0 Blue dCi", "E-Tech"],
    Laguna: [
      "1.6 16V",
      "1.8 16V",
      "2.0 16V",
      "1.5 dCi",
      "1.9 dCi",
      "2.0 dCi",
      "3.0 V6 dCi",
    ],
    Talisman: ["1.3 TCe", "1.6 TCe", "1.5 dCi", "1.6 dCi", "2.0 Blue dCi"],
    Kangoo: ["1.2 TCe", "1.3 TCe", "1.5 dCi", "1.5 Blue dCi", "1.6 16V"],
    Trafic: ["1.6 dCi", "2.0 dCi", "2.0 Blue dCi"],
    Master: ["2.3 dCi", "2.3 Blue dCi"],
    Zoe: ["R90", "R110", "R135"],
    "R5 E-Tech": ["Électrique 95 ch", "Électrique 120 ch", "Électrique 150 ch"],
    "R4 E-Tech": ["Électrique 120 ch", "Électrique 150 ch"],
    Rafale: ["1.2 E-Tech"],
    Symbioz: ["1.6 E-Tech", "1.3 TCe mild hybrid"],
  },

  Peugeot: {
    108: ["1.0 VTi", "1.2 PureTech"],
    107: ["1.0 essence"],
    206: ["1.1", "1.4", "1.6 16V", "2.0 S16", "1.4 HDi", "1.6 HDi", "2.0 HDi"],
    207: ["1.4 VTi", "1.6 VTi", "1.6 THP", "1.4 HDi", "1.6 HDi"],
    208: [
      "1.0 VTi",
      "1.2 PureTech",
      "1.2 Hybrid",
      "1.4 HDi",
      "1.5 BlueHDi",
      "1.6 BlueHDi",
      "e-208 électrique",
    ],
    2008: ["1.2 PureTech", "1.2 Hybrid", "1.5 BlueHDi", "e-2008 électrique"],
    308: [
      "1.2 PureTech",
      "1.2 Hybrid",
      "1.6 THP",
      "1.5 BlueHDi",
      "1.6 BlueHDi",
      "2.0 BlueHDi",
      "1.6 plug-in hybrid",
    ],
    3008: [
      "1.2 PureTech",
      "1.6 THP",
      "1.2 Hybrid",
      "1.5 BlueHDi",
      "1.6 BlueHDi",
      "2.0 BlueHDi",
      "Hybrid rechargeable",
    ],
    408: ["1.2 PureTech", "1.2 Hybrid", "1.6 Hybrid rechargeable"],
    508: [
      "1.2 PureTech",
      "1.6 THP",
      "1.5 BlueHDi",
      "2.0 BlueHDi",
      "Hybrid rechargeable",
    ],
    5008: [
      "1.2 PureTech",
      "1.6 THP",
      "1.5 BlueHDi",
      "1.6 BlueHDi",
      "2.0 BlueHDi",
      "Hybrid",
    ],
    Partner: [
      "1.6 HDi",
      "1.5 BlueHDi",
      "1.6 BlueHDi",
      "1.2 PureTech",
      "Électrique",
    ],
    Rifter: ["1.2 PureTech", "1.5 BlueHDi", "1.5 diesel", "Électrique"],
    Expert: ["1.6 HDi", "2.0 HDi", "1.5 BlueHDi", "2.0 BlueHDi", "Électrique"],
    Traveller: ["2.0 BlueHDi", "Électrique"],
    "e-208": ["Électrique 136 ch", "Électrique 156 ch"],
    "e-2008": ["Électrique 136 ch", "Électrique 156 ch"],
  },
  Citroën: {
    C1: ["1.0 VTi", "1.2 PureTech"],
    C2: ["1.1", "1.4", "1.6 16V", "1.4 HDi"],
    C3: [
      "1.1",
      "1.4",
      "1.2 PureTech",
      "1.4 HDi",
      "1.5 BlueHDi",
      "1.6 BlueHDi",
      "Hybrid",
    ],
    "C3 Aircross": ["1.2 PureTech", "1.2 Hybrid", "1.5 BlueHDi", "1.6 BlueHDi"],
    C4: [
      "1.2 PureTech",
      "1.2 Hybrid",
      "1.5 BlueHDi",
      "1.6 BlueHDi",
      "Électrique",
    ],
    "C4 Cactus": ["1.2 PureTech", "1.6 VTi", "1.6 BlueHDi", "1.6 HDi"],

    "C4 Picasso": [
      "1.6 VTi",
      "1.6 THP",
      "1.8 16V",
      "2.0 16V",
      "1.2 PureTech",
      "1.6 HDi",
      "1.6 BlueHDi",
      "2.0 HDi",
      "2.0 BlueHDi",
    ],

    C5: ["1.8 16V", "2.0 16V", "1.6 THP", "1.6 HDi", "2.0 HDi", "2.2 HDi"],
    "C5 Aircross": [
      "1.2 PureTech",
      "1.6 PureTech",
      "1.5 BlueHDi",
      "2.0 BlueHDi",
      "Hybrid rechargeable",
    ],
    "C5 X": ["1.2 PureTech", "1.2 Hybrid", "1.6 Hybrid rechargeable"],
    Berlingo: [
      "1.6 HDi",
      "1.5 BlueHDi",
      "1.6 BlueHDi",
      "1.2 PureTech",
      "Électrique",
    ],
    Jumpy: ["1.6 HDi", "2.0 HDi", "1.5 BlueHDi", "2.0 BlueHDi", "Électrique"],
    SpaceTourer: ["2.0 BlueHDi", "Électrique"],
    "ë-C3": ["Électrique 113 ch"],
    "ë-C4": ["Électrique 136 ch", "Électrique 156 ch"],
  },
  Dacia: {
    Sandero: [
      "1.0 SCe",
      "0.9 TCe",
      "1.0 TCe",
      "1.0 ECO-G",
      "1.5 dCi",
      "1.5 Blue dCi",
    ],
    Logan: ["1.4 MPI", "1.6 MPI", "0.9 TCe", "1.0 SCe", "1.5 dCi", "1.0 ECO-G"],
    Duster: [
      "1.2 TCe",
      "1.3 TCe",
      "1.0 ECO-G",
      "1.0 TCe",
      "1.5 dCi",
      "1.5 Blue dCi",
      "1.6 SCe",
      "1.6 Hybrid",
    ],
    Spring: ["Électrique 45 ch", "Électrique 65 ch"],
    Jogger: ["1.0 TCe", "1.0 ECO-G", "1.6 Hybrid"],
    Lodgy: ["1.2 TCe", "1.6 MPI", "1.5 dCi"],
    Dokker: ["1.2 TCe", "1.6 MPI", "1.5 dCi"],
    Bigster: ["1.2 mild hybrid", "1.2 mild hybrid 4x4", "1.8 hybrid"],
  },
  Volkswagen: {
    Polo: ["1.0 MPI", "1.0 TSI", "1.2 TSI", "1.4 TSI", "1.6 TDI", "1.4 TDI"],
    Golf: [
      "1.0 TSI",
      "1.2 TSI",
      "1.4 TSI",
      "1.5 TSI",
      "2.0 TSI",
      "1.6 TDI",
      "2.0 TDI",
      "GTE hybride rechargeable",
    ],
    Passat: [
      "1.4 TSI",
      "1.5 TSI",
      "2.0 TSI",
      "1.6 TDI",
      "2.0 TDI",
      "GTE hybride rechargeable",
    ],
    Tiguan: ["1.4 TSI", "1.5 TSI", "2.0 TSI", "2.0 TDI", "eHybrid"],
    "T-Roc": ["1.0 TSI", "1.5 TSI", "2.0 TSI", "1.6 TDI", "2.0 TDI"],
    "T-Cross": ["1.0 TSI", "1.5 TSI", "1.6 TDI"],
    Touran: ["1.2 TSI", "1.4 TSI", "1.5 TSI", "1.6 TDI", "2.0 TDI"],
    Touareg: ["3.0 V6 TDI", "3.0 V6 TSI eHybrid", "4.2 V8 TDI"],
    "Up!": ["1.0 MPI", "1.0 TSI", "e-up! électrique"],
    "ID.3": ["Électrique 45 kWh", "Électrique 58 kWh", "Électrique 77 kWh"],
    "ID.4": ["Électrique 52 kWh", "Électrique 77 kWh"],
    "ID.5": ["Électrique 77 kWh"],
    "ID.7": ["Électrique 77 kWh", "Électrique 86 kWh"],
  },
  BMW: {
    "Série 1": [
      "116i",
      "118i",
      "120i",
      "125i",
      "M135i",
      "116d",
      "118d",
      "120d",
    ],
    "Série 2": [
      "218i",
      "220i",
      "230i",
      "M240i",
      "218d",
      "220d",
      "225e hybride rechargeable",
    ],
    "Série 3": [
      "316i",
      "318i",
      "320i",
      "330i",
      "340i",
      "318d",
      "320d",
      "330d",
      "330e hybride rechargeable",
    ],
    "Série 4": ["420i", "430i", "M440i", "420d", "430d"],
    "Série 5": [
      "520i",
      "530i",
      "540i",
      "550i",
      "520d",
      "530d",
      "540d",
      "530e hybride rechargeable",
    ],
    "Série 7": [
      "740i",
      "750e hybride rechargeable",
      "760i",
      "740d",
      "i7 électrique",
    ],
    X1: [
      "sDrive18i",
      "sDrive20i",
      "xDrive23i",
      "sDrive18d",
      "xDrive20d",
      "xDrive25e hybride",
    ],
    X2: [
      "sDrive18i",
      "sDrive20i",
      "M35i",
      "sDrive18d",
      "xDrive20d",
      "xDrive25e hybride",
    ],
    X3: [
      "20i",
      "30i",
      "M40i",
      "20d",
      "30d",
      "M40d",
      "30e hybride rechargeable",
    ],
    X4: ["20i", "30i", "M40i", "20d", "30d", "M40d"],
    X5: ["40i", "50e hybride rechargeable", "M60i", "30d", "40d", "M50d"],
    X6: ["40i", "M60i", "30d", "40d", "M50d"],
    X7: ["40i", "M60i", "40d", "M50d"],
    i3: ["Électrique 170 ch", "Électrique 184 ch"],
    i4: ["eDrive35 électrique", "eDrive40 électrique", "M50 électrique"],
    iX: ["xDrive40 électrique", "xDrive50 électrique", "M60 électrique"],
  },
  Audi: {
    A1: ["25 TFSI", "30 TFSI", "35 TFSI", "30 TDI"],
    A3: [
      "30 TFSI",
      "35 TFSI",
      "40 TFSI",
      "35 TDI",
      "40 TDI",
      "TFSI e hybride rechargeable",
    ],
    A4: [
      "35 TFSI",
      "40 TFSI",
      "45 TFSI",
      "30 TDI",
      "35 TDI",
      "40 TDI",
      "45 TDI",
    ],
    A5: ["35 TFSI", "40 TFSI", "45 TFSI", "35 TDI", "40 TDI"],
    A6: [
      "40 TFSI",
      "45 TFSI",
      "55 TFSI",
      "40 TDI",
      "45 TDI",
      "50 TDI",
      "TFSI e",
    ],
    A7: ["45 TFSI", "55 TFSI", "40 TDI", "50 TDI", "TFSI e"],
    A8: ["50 TDI", "55 TFSI", "60 TFSI e"],
    Q2: ["30 TFSI", "35 TFSI", "30 TDI", "35 TDI"],
    Q3: ["35 TFSI", "40 TFSI", "45 TFSI", "35 TDI", "40 TDI"],
    Q5: ["40 TFSI", "45 TFSI", "50 TFSI e", "35 TDI", "40 TDI"],
    Q7: ["45 TDI", "50 TDI", "55 TFSI e"],
    Q8: ["45 TDI", "50 TDI", "55 TFSI", "60 TFSI e"],
    "e-tron": ["Électrique 50 quattro", "Électrique 55 quattro"],
    "Q4 e-tron": [
      "Électrique 35",
      "Électrique 40",
      "Électrique 45",
      "Électrique 50 quattro",
    ],
  },
  "Mercedes-Benz": {
    "Classe A": [
      "A 160",
      "A 180",
      "A 200",
      "A 250",
      "A 180 d",
      "A 200 d",
      "A 220 d",
    ],
    "Classe B": ["B 180", "B 200", "B 220", "B 180 d", "B 200 d"],
    "Classe C": [
      "C 180",
      "C 200",
      "C 300",
      "C 43 AMG",
      "C 180 d",
      "C 200 d",
      "C 220 d",
      "C 300 d",
    ],
    "Classe E": [
      "E 200",
      "E 300",
      "E 450",
      "E 53 AMG",
      "E 200 d",
      "E 220 d",
      "E 300 d",
    ],
    "Classe S": [
      "S 350 d",
      "S 400 d",
      "S 450",
      "S 500",
      "S 580 e hybride rechargeable",
    ],
    CLA: [
      "CLA 180",
      "CLA 200",
      "CLA 250",
      "CLA 180 d",
      "CLA 200 d",
      "CLA 220 d",
    ],
    GLA: [
      "GLA 180",
      "GLA 200",
      "GLA 250",
      "GLA 200 d",
      "GLA 220 d",
      "EQA électrique",
    ],
    GLB: ["GLB 180", "GLB 200", "GLB 250", "GLB 200 d", "GLB 220 d"],
    GLC: [
      "GLC 200",
      "GLC 300",
      "GLC 43 AMG",
      "GLC 200 d",
      "GLC 220 d",
      "GLC 300 d",
      "GLC 300 e hybride",
    ],
    GLE: ["GLE 300 d", "GLE 350 d", "GLE 450", "GLE 450 e hybride"],
    GLS: ["GLS 450", "GLS 580", "GLS 350 d", "GLS 400 d"],
    EQA: [
      "EQA 250 électrique",
      "EQA 300 4MATIC électrique",
      "EQA 350 4MATIC électrique",
    ],
    EQB: [
      "EQB 250 électrique",
      "EQB 300 4MATIC électrique",
      "EQB 350 4MATIC électrique",
    ],
    EQE: [
      "EQE 300 électrique",
      "EQE 350 électrique",
      "EQE 500 4MATIC électrique",
      "AMG EQE électrique",
    ],
    EQS: [
      "EQS 450+ électrique",
      "EQS 450 4MATIC électrique",
      "EQS 580 4MATIC électrique",
    ],
  },
  Toyota: {
    Yaris: ["1.0 VVT-i", "1.3 VVT-i", "1.5 VVT-iE", "1.5 Hybrid"],
    Corolla: ["1.2 Turbo", "1.8 Hybrid", "2.0 Hybrid", "1.4 D-4D"],
    Aygo: ["1.0 VVT-i", "1.0 essence"],
    Auris: [
      "1.33 VVT-i",
      "1.6 Valvematic",
      "1.4 D-4D",
      "1.6 D-4D",
      "1.8 Hybrid",
    ],
    "C-HR": ["1.2 Turbo", "1.8 Hybrid", "2.0 Hybrid", "2.0 Plug-in Hybrid"],
    RAV4: ["2.0 VVT-i", "2.2 D-4D", "2.5 Hybrid", "2.5 Plug-in Hybrid"],
    Prius: ["1.8 Hybrid", "2.0 Hybrid", "Plug-in Hybrid"],
    "Yaris Cross": ["1.5 Hybrid"],
    Proace: ["1.5 D-4D", "2.0 D-4D", "Électrique"],
    "Land Cruiser": ["2.8 D-4D", "3.0 D-4D", "4.0 V6 essence", "4.2 D"],
    bZ4X: ["Électrique traction", "Électrique AWD"],
  },
  Ford: {
    Fiesta: [
      "1.0 EcoBoost",
      "1.1 Ti-VCT",
      "1.25 Duratec",
      "1.4 TDCi",
      "1.5 TDCi",
    ],
    Focus: [
      "1.0 EcoBoost",
      "1.5 EcoBoost",
      "1.6 Ti-VCT",
      "1.5 TDCi",
      "1.6 TDCi",
      "2.0 TDCi",
    ],
    Puma: ["1.0 EcoBoost", "1.0 EcoBoost mHEV"],
    Kuga: [
      "1.5 EcoBoost",
      "2.0 EcoBlue",
      "1.5 EcoBlue",
      "2.5 FHEV hybride",
      "2.5 PHEV rechargeable",
    ],
    Mondeo: [
      "1.5 EcoBoost",
      "2.0 EcoBoost",
      "1.5 TDCi",
      "2.0 TDCi",
      "2.0 Hybrid",
    ],
    Mustang: ["2.3 EcoBoost", "5.0 V8"],
    Explorer: ["2.3 EcoBoost", "3.0 EcoBoost", "3.0 PHEV", "Électrique"],
    Transit: ["2.0 EcoBlue", "2.2 TDCi", "Électrique"],
    Ranger: ["2.0 EcoBlue", "2.2 TDCi", "3.2 TDCi", "3.0 V6 EcoBlue"],
    Tourneo: ["1.0 EcoBoost", "1.5 EcoBlue", "2.0 EcoBlue", "Électrique"],
  },
  Opel: {
    Corsa: [
      "1.0 Turbo",
      "1.2",
      "1.2 Turbo",
      "1.4",
      "1.5 Diesel",
      "1.3 CDTI",
      "1.4 Turbo",
      "Électrique",
    ],
    Astra: [
      "1.2 Turbo",
      "1.4 Turbo",
      "1.6 Turbo",
      "1.5 Diesel",
      "1.6 CDTI",
      "2.0 CDTI",
      "Hybrid rechargeable",
    ],
    Mokka: ["1.2 Turbo", "1.5 Diesel", "Électrique"],
    Crossland: ["1.2", "1.2 Turbo", "1.5 Diesel", "1.6 Diesel"],
    Grandland: [
      "1.2 Turbo",
      "1.6 Turbo",
      "1.5 Diesel",
      "2.0 Diesel",
      "Hybrid rechargeable",
    ],
    Insignia: ["1.5 Turbo", "2.0 Turbo", "1.6 CDTI", "2.0 CDTI"],
    Zafira: ["1.4 Turbo", "1.6 Turbo", "1.6 CDTI", "2.0 CDTI"],
    Combo: ["1.2 Turbo", "1.5 Diesel", "1.6 CDTI", "Électrique"],
    Vivaro: ["1.5 Diesel", "1.6 CDTI", "2.0 Diesel", "Électrique"],
  },
  Fiat: {
    500: ["1.2 FIRE", "0.9 TwinAir", "1.0 Hybrid", "Électrique"],
    Panda: ["1.1 FIRE", "1.2 FIRE", "0.9 TwinAir", "1.0 Hybrid"],
    Tipo: ["1.4 FIRE", "1.4 T-Jet", "1.0 T3", "1.3 MultiJet", "1.6 MultiJet"],
    Punto: [
      "1.2 FIRE",
      "1.4 FIRE",
      "1.4 T-Jet",
      "1.3 MultiJet",
      "1.6 MultiJet",
    ],
    "500X": [
      "1.0 FireFly Turbo",
      "1.3 FireFly Turbo",
      "1.6 E-torQ",
      "1.6 MultiJet",
      "2.0 MultiJet",
    ],
    "500L": ["1.4 FIRE", "0.9 TwinAir", "1.3 MultiJet", "1.6 MultiJet"],
    Doblo: [
      "1.4 T-Jet",
      "1.6 MultiJet",
      "1.3 MultiJet",
      "2.0 MultiJet",
      "Électrique",
    ],
    Ducato: ["2.2 Multijet", "2.3 Multijet", "3.0 Multijet", "Électrique"],
    "Grande Panda": ["1.2 Hybrid", "Électrique"],
  },
  Hyundai: {
    i10: ["1.0 MPI", "1.2 MPI"],
    i20: ["1.0 T-GDi", "1.2 MPI", "1.4 MPI", "1.1 CRDi", "1.4 CRDi"],
    i30: ["1.0 T-GDi", "1.4 T-GDi", "1.5 T-GDi", "1.6 CRDi", "2.0 T-GDi N"],
    Kona: ["1.0 T-GDi", "1.6 T-GDi", "1.6 CRDi", "1.6 Hybrid", "Électrique"],
    Tucson: [
      "1.6 T-GDi",
      "1.6 CRDi",
      "2.0 CRDi",
      "1.6 Hybrid",
      "1.6 Plug-in Hybrid",
    ],
    "Santa Fe": [
      "2.2 CRDi",
      "2.4 GDi",
      "1.6 T-GDi Hybrid",
      "1.6 T-GDi Plug-in Hybrid",
    ],
    "IONIQ 5": [
      "Électrique 58 kWh",
      "Électrique 72.6 kWh",
      "Électrique 77.4 kWh",
      "Électrique 84 kWh",
    ],
    "IONIQ 6": ["Électrique 53 kWh", "Électrique 77.4 kWh"],
    Bayon: ["1.0 T-GDi", "1.2 MPI", "1.0 T-GDi mild hybrid"],
  },
  Kia: {
    Picanto: ["1.0 MPI", "1.2 MPI"],
    Rio: ["1.0 T-GDi", "1.2 MPI", "1.4 MPI", "1.1 CRDi", "1.4 CRDi"],
    Ceed: ["1.0 T-GDi", "1.4 T-GDi", "1.5 T-GDi", "1.6 CRDi", "1.6 GDi PHEV"],
    Stonic: ["1.0 T-GDi", "1.2 MPI", "1.4 MPI", "1.6 CRDi"],
    Niro: ["1.6 GDi Hybrid", "1.6 GDi Plug-in Hybrid", "Électrique"],
    Sportage: [
      "1.6 T-GDi",
      "1.6 CRDi",
      "2.0 CRDi",
      "1.6 Hybrid",
      "1.6 Plug-in Hybrid",
    ],
    Sorento: [
      "2.2 CRDi",
      "2.4 GDi",
      "3.5 V6",
      "1.6 T-GDi Hybrid",
      "1.6 T-GDi Plug-in Hybrid",
    ],
    EV3: ["Électrique 58.3 kWh", "Électrique 81.4 kWh"],
    EV6: ["Électrique 58 kWh", "Électrique 77.4 kWh", "Électrique 84 kWh"],
    EV9: ["Électrique 76.1 kWh", "Électrique 99.8 kWh"],
  },
  Nissan: {
    Micra: ["1.0", "1.2", "0.9 IG-T", "1.0 IG-T", "1.5 dCi"],
    Juke: ["1.6 essence", "1.2 DIG-T", "1.0 DIG-T", "1.5 dCi", "1.6 Hybrid"],
    Qashqai: [
      "1.2 DIG-T",
      "1.3 DIG-T",
      "1.5 dCi",
      "1.6 dCi",
      "1.7 dCi",
      "1.5 e-Power",
    ],
    "X-Trail": [
      "1.6 DIG-T",
      "2.0 essence",
      "1.6 dCi",
      "2.0 dCi",
      "1.7 dCi",
      "1.5 e-Power",
    ],
    Leaf: [
      "Électrique 24 kWh",
      "Électrique 30 kWh",
      "Électrique 40 kWh",
      "Électrique 62 kWh",
    ],
    Ariya: ["Électrique 63 kWh", "Électrique 87 kWh"],
    Note: ["1.2 essence", "1.2 DIG-S", "1.5 dCi"],
    Pulsar: ["1.2 DIG-T", "1.6 DIG-T", "1.5 dCi"],
  },
  Volvo: {
    C30: [
      "1.6 essence",
      "1.8 essence",
      "2.0 essence",
      "2.4i",
      "1.6D",
      "2.0D",
      "D5",
    ],
    S60: [
      "T4",
      "T5",
      "T6",
      "B4 mild hybrid",
      "B5 mild hybrid",
      "D3",
      "D4",
      "D5",
      "T8 hybride rechargeable",
    ],
    S90: [
      "T4",
      "T5",
      "T6",
      "B4 mild hybrid",
      "B5 mild hybrid",
      "B6 mild hybrid",
      "D4",
      "D5",
      "T8 hybride rechargeable",
    ],
    V40: ["T2", "T3", "T4", "T5", "D2", "D3", "D4"],
    V60: [
      "T4",
      "T5",
      "T6",
      "B3 mild hybrid",
      "B4 mild hybrid",
      "B5 mild hybrid",
      "D3",
      "D4",
      "D5",
      "T6 Recharge",
      "T8 Recharge",
    ],
    V90: [
      "T4",
      "T5",
      "T6",
      "B4 mild hybrid",
      "B5 mild hybrid",
      "B6 mild hybrid",
      "D4",
      "D5",
      "T8 Recharge",
    ],
    XC40: [
      "T2",
      "T3",
      "T4",
      "B3 mild hybrid",
      "B4 mild hybrid",
      "D3",
      "D4",
      "T4 Recharge",
      "T5 Recharge",
      "Électrique",
    ],
    XC60: [
      "T5",
      "T6",
      "B4 mild hybrid",
      "B5 mild hybrid",
      "B6 mild hybrid",
      "D4",
      "D5",
      "T6 Recharge",
      "T8 Recharge",
    ],
    XC90: [
      "T5",
      "T6",
      "B5 mild hybrid",
      "B6 mild hybrid",
      "D4",
      "D5",
      "T8 Recharge",
    ],
    EX30: ["Électrique 51 kWh", "Électrique 69 kWh"],
    EX40: ["Électrique propulsion", "Électrique Twin Motor"],
    EX90: ["Électrique Twin Motor", "Électrique Twin Motor Performance"],
  },
};

const vehicleModels = {
  Renault: [
    "Clio",
    "Clio 2",
    "Clio 3",
    "Clio 4",
    "Clio 5",
    "Twingo",
    "Twingo 2",
    "Twingo 3",
    "Mégane",
    "Mégane 2",
    "Mégane 3",
    "Mégane 4",
    "Scénic",
    "Grand Scénic",
    "Captur",
    "Kadjar",
    "Austral",
    "Arkana",
    "Koleos",
    "Espace",
    "Laguna",
    "Talisman",
    "Kangoo",
    "Trafic",
    "Master",
    "Zoe",
    "R5 E-Tech",
    "R4 E-Tech",
    "Rafale",
    "Symbioz",
  ],
  Peugeot: [
    "108",
    "107",
    "206",
    "207",
    "208",
    "2008",
    "308",
    "3008",
    "408",
    "508",
    "5008",
    "Partner",
    "Rifter",
    "Expert",
    "Traveller",
    "e-208",
    "e-2008",
  ],
  Citroën: [
    "C1",
    "C2",
    "C3",
    "C3 Aircross",
    "C4",
    "C4 Picasso",
    "C4 Cactus",
    "C5",
    "C5 Aircross",
    "C5 X",
    "Berlingo",
    "Jumpy",
    "SpaceTourer",
    "ë-C3",
    "ë-C4",
  ],
  Dacia: [
    "Sandero",
    "Logan",
    "Duster",
    "Spring",
    "Jogger",
    "Lodgy",
    "Dokker",
    "Bigster",
  ],
  Volkswagen: [
    "Polo",
    "Golf",
    "Passat",
    "Tiguan",
    "T-Roc",
    "T-Cross",
    "Touran",
    "Touareg",
    "Up!",
    "ID.3",
    "ID.4",
    "ID.5",
    "ID.7",
  ],
  BMW: [
    "Série 1",
    "Série 2",
    "Série 3",
    "Série 4",
    "Série 5",
    "Série 7",
    "X1",
    "X2",
    "X3",
    "X4",
    "X5",
    "X6",
    "X7",
    "i3",
    "i4",
    "iX",
  ],

  "Mercedes-Benz": [
    "Classe A",
    "Classe B",
    "Classe C",
    "Classe E",
    "Classe S",
    "CLA",
    "GLA",
    "GLB",
    "GLC",
    "GLE",
    "GLS",
    "EQA",
    "EQB",
    "EQE",
    "EQS",
  ],

  Fiat: [
    "500",
    "Panda",
    "Tipo",
    "Punto",
    "500X",
    "500L",
    "Doblo",
    "Ducato",
    "Grande Panda",
  ],
  Kia: [
    "Picanto",
    "Rio",
    "Ceed",
    "Stonic",
    "Niro",
    "Sportage",
    "Sorento",
    "EV3",
    "EV6",
    "EV9",
  ],
  Volvo: [
    "C30",
    "S60",
    "S90",
    "V40",
    "V60",
    "V90",
    "XC40",
    "XC60",
    "XC90",
    "EX30",
    "EX40",
    "EX90",
  ],
  Autre: ["Modèle non répertorié"],
};

const modal = document.querySelector("#vehicleModal");
const form = document.querySelector("#vehicleForm");

const brandInput = document.querySelector("#vehicleBrand");
const modelInput = document.querySelector("#vehicleModel");
const yearInput = document.querySelector("#vehicleYear");
const fuelInput = document.querySelector("#vehicleFuel");
const engineInput = document.querySelector("#vehicleEngine");
const mileageInput = document.querySelector("#vehicleMileage");

let vehicle = null;

// Mettre à jour les modèles selon la marque choisie
function updateModelOptions(selectedModel = "") {
  const models = vehicleModels[brandInput.value] || [];

  modelInput.innerHTML = "";

  const placeholder = document.createElement("option");
  placeholder.value = "";
  placeholder.textContent = models.length
    ? "Choisir un modèle"
    : "Choisissez d'abord une marque";
  modelInput.appendChild(placeholder);

  modelInput.disabled = models.length === 0;

  models.forEach((model) => {
    const option = document.createElement("option");
    option.value = model;
    option.textContent = model;
    modelInput.appendChild(option);
  });

  if (models.includes(selectedModel)) {
    modelInput.value = selectedModel;
  }

  updateEngineOptions();
}

// Proposer les motorisations selon la marque et le modèle
function updateEngineOptions(selectedEngine = "") {
  const engines = vehicleEngines[brandInput.value]?.[modelInput.value] || [];

  engineInput.innerHTML = "";

  const placeholder = document.createElement("option");
  placeholder.value = "";
  placeholder.textContent = engines.length
    ? "Choisir une motorisation"
    : "Motorisations non répertoriées";
  engineInput.appendChild(placeholder);

  engineInput.disabled = engines.length === 0;

  engines.forEach((engine) => {
    const option = document.createElement("option");
    option.value = engine;
    option.textContent = engine;
    engineInput.appendChild(option);
  });

  if (engines.includes(selectedEngine)) {
    engineInput.value = selectedEngine;
  }
}

brandInput.addEventListener("change", () => {
  updateModelOptions();
});

modelInput.addEventListener("change", () => {
  updateEngineOptions();
});

// Ouvrir le formulaire
function openVehicleModal() {
  form.reset();

  if (vehicle) {
    brandInput.value = vehicle.brand;
    updateModelOptions(vehicle.model);
    updateEngineOptions(vehicle.engine);
    yearInput.value = vehicle.year;
    fuelInput.value = vehicle.fuel;
    mileageInput.value = vehicle.mileage;

    document.querySelector("#modalTitle").textContent = "Modifier mon véhicule";
  } else {
    updateModelOptions();
    document.querySelector("#modalTitle").textContent = "Ajouter mon véhicule";
  }

  modal.hidden = false;
  brandInput.focus();
}

// Fermer le formulaire
function closeVehicleModal() {
  modal.hidden = true;
}

// Enregistrer les informations
function saveVehicle(event) {
  event.preventDefault();

  const newVehicle = {
    brand: brandInput.value.trim(),
    model: modelInput.value.trim(),
    year: Number(yearInput.value),
    fuel: fuelInput.value,
    engine: engineInput.value.trim(),
    mileage: Number(mileageInput.value),
    initialMileage: vehicle?.initialMileage ?? Number(mileageInput.value),
  };
  if (
    !newVehicle.brand ||
    !newVehicle.model ||
    !newVehicle.fuel ||
    !Number.isInteger(newVehicle.year) ||
    newVehicle.year < 1900 ||
    newVehicle.year > new Date().getFullYear() ||
    !Number.isSafeInteger(newVehicle.mileage) ||
    newVehicle.mileage < 0
  ) {
    alert("Vérifiez les informations saisies.");
    return;
  }

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newVehicle));
    vehicle = newVehicle;
    displayVehicle();
    closeVehicleModal();
  } catch (error) {
    alert("Impossible de sauvegarder le véhicule sur cet appareil.");
    console.error(error);
  }
}

// Afficher le véhicule sur le tableau de bord

function displayVehicle() {
  const card = document.querySelector("#vehicleCard");

  if (!vehicle) {
    card.innerHTML = `
      <div class="vehicle-placeholder">🚘</div>
      <div class="vehicle-information">
        <span class="vehicle-tag">VÉHICULE PRINCIPAL</span>
        <h3>Aucun véhicule enregistré</h3>
        <p>Ajoutez votre véhicule pour commencer à suivre vos informations automobiles.</p>
        <button class="primary-button" id="addVehicleCard">
          Ajouter mon véhicule
        </button>
      </div>
    `;

    document.querySelector("#dashboardMileage").textContent = "-- km";
    document
      .querySelector("#addVehicleCard")
      .addEventListener("click", openVehicleModal);

    return;
  }

  // Logos des constructeurs
  const vehicleLogos = {
    BMW: "logo-bmw.png",
    Citroën: "logo-citroen.png",
    Dacia: "logo-dacia.png",
    Kia: "logo-kia.png",
    "Mercedes-Benz": "logo-mercedes.png",
    Peugeot: "logo-peugeot.png",
    Renault: "logo-renault.png",
    Volkswagen: "logo-volkswagen.png",
    Volvo: "logo-volvo.png",
  };

  const logo = vehicleLogos[vehicle.brand];

  card.innerHTML = `
    <div class="vehicle-placeholder">
      ${
        logo
          ? `<img src="/assets/logos/${logo}" alt="Logo ${vehicle.brand}" onerror="this.style.display='none'; this.parentElement.textContent='🚘';">`
          : "🚘"
      }
    </div>

    <div class="vehicle-information">
      <span class="vehicle-tag">VÉHICULE PRINCIPAL</span>
      <h3 id="displayVehicleName"></h3>
      <p id="displayVehicleDetails"></p>
      <p id="displayVehicleMileage"></p>

      <button class="primary-button" id="editVehicle">
        Modifier mon véhicule
      </button>
    </div>
  `;

  document.querySelector("#displayVehicleName").textContent =
    `${vehicle.brand} ${vehicle.model}`;

  document.querySelector("#displayVehicleDetails").textContent =
    `${vehicle.year} · ${vehicle.fuel}` +
    (vehicle.engine ? ` · ${vehicle.engine}` : "");

  document.querySelector("#displayVehicleMileage").textContent =
    `Kilométrage : ${vehicle.mileage.toLocaleString("fr-FR")} km`;

  document.querySelector("#dashboardMileage").textContent =
    `${vehicle.mileage.toLocaleString("fr-FR")} km`;

  document
    .querySelector("#editVehicle")
    .addEventListener("click", openVehicleModal);
}

// Récupérer le véhicule enregistré au démarrage
function loadVehicle() {
  try {
    const savedVehicle = localStorage.getItem(STORAGE_KEY);
    vehicle = savedVehicle ? JSON.parse(savedVehicle) : null;

    if (
      vehicle &&
      typeof vehicle.brand === "string" &&
      typeof vehicle.model === "string" &&
      Number.isInteger(vehicle.year) &&
      typeof vehicle.fuel === "string" &&
      typeof vehicle.engine === "string" &&
      Number.isSafeInteger(vehicle.mileage) &&
      vehicle.mileage >= 0
    ) {
      displayVehicle();
    } else {
      vehicle = null;
      displayVehicle();
    }
  } catch (error) {
    vehicle = null;
    displayVehicle();
    console.error("Erreur de lecture du véhicule :", error);
  }
}

// Boutons et événements
document
  .querySelector("#addVehicle")
  .addEventListener("click", openVehicleModal);

document
  .querySelector("#addVehicleCard")
  .addEventListener("click", openVehicleModal);

document
  .querySelector("#closeModal")
  .addEventListener("click", closeVehicleModal);

document
  .querySelector("#cancelModal")
  .addEventListener("click", closeVehicleModal);

form.addEventListener("submit", saveVehicle);

modal.addEventListener("click", (event) => {
  if (event.target === modal) {
    closeVehicleModal();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !modal.hidden) {
    closeVehicleModal();
  }
});

loadVehicle();

// ========================================
// OUVERTURE DU FORMULAIRE CARBURANT
// ========================================

const addFuelButton = document.querySelector("#addFuel");
const fuelModal = document.querySelector("#fuelModal");
const closeFuelModal = document.querySelector("#closeFuelModal");
const cancelFuelModal = document.querySelector("#cancelFuelModal");

// Ouvrir le formulaire
addFuelButton.addEventListener("click", () => {
  fuelModal.hidden = false;

  // Mettre la date du jour automatiquement
  document.querySelector("#fuelDate").value = new Date()
    .toISOString()
    .split("T")[0];
});

// Fermer avec la croix
closeFuelModal.addEventListener("click", () => {
  fuelModal.hidden = true;
});

// Fermer avec le bouton Annuler
cancelFuelModal.addEventListener("click", () => {
  fuelModal.hidden = true;
});

// Fermer en cliquant à l'extérieur du formulaire
fuelModal.addEventListener("click", (event) => {
  if (event.target === fuelModal) {
    fuelModal.hidden = true;
  }
});

// ========================================
// GESTION DES PLEINS DE CARBURANT
// ========================================

const fuelDate = document.querySelector("#fuelDate");
const fuelMileage = document.querySelector("#fuelMileage");
const fuelLiters = document.querySelector("#fuelLiters");
const fuelTotal = document.querySelector("#fuelTotal");
const fuelPrice = document.querySelector("#fuelPrice");
const fuelForm = document.querySelector("#fuelForm");
const fuelHistory = document.querySelector("#fuelHistory");

// Récupérer les pleins enregistrés
let fuelEntries = JSON.parse(
  localStorage.getItem("suisTonAuto_fuelEntries") || "[]",
);

// ========================================
// MODIFICATION ET SUPPRESSION DES PLEINS
// ========================================

let editingFuelIndex = null;

// Calcul automatique du prix au litre
function calculateFuelPrice() {
  const liters = Number(fuelLiters.value);
  const total = Number(fuelTotal.value);

  if (liters > 0 && total > 0) {
    fuelPrice.value = (total / liters).toFixed(3) + " € / L";
  } else {
    fuelPrice.value = "-- € / L";
  }
}

fuelLiters.addEventListener("input", calculateFuelPrice);
fuelTotal.addEventListener("input", calculateFuelPrice);

// Afficher les pleins
function displayFuelEntries() {
  fuelHistory.innerHTML = "";

  if (fuelEntries.length === 0) {
    fuelHistory.innerHTML = `
      <p>Aucun plein enregistré pour le moment.</p>
    `;
  } else {
    const sortedEntries = fuelEntries
      .map((entry, index) => ({ ...entry, originalIndex: index }))
      .sort((a, b) => new Date(b.date) - new Date(a.date));

    sortedEntries.forEach((entry) => {
      const item = document.createElement("div");
      item.className = "fuel-entry";

      item.innerHTML = `
  <div class="fuel-entry-header">
    <div>
      <span class="fuel-entry-label">PLEIN DU</span>
      <h3>${new Date(entry.date).toLocaleDateString("fr-FR")}</h3>
    </div>

    <span class="fuel-status ${entry.fullTank ? "full" : "partial"}">
      ${entry.fullTank ? "Plein complet" : "Plein partiel"}
    </span>
  </div>

  <div class="fuel-entry-main">
    <div class="fuel-entry-amount">
      <span>Montant total</span>
      <strong>${entry.price.toFixed(2)} €</strong>
    </div>

    <div class="fuel-entry-price">
      <span>Prix au litre</span>
      <strong>${entry.pricePerLiter.toFixed(3)} €<small>/L</small></strong>
    </div>
  </div>

  <div class="fuel-entry-details">
    <div>
      <span>⛽ Carburant</span>
      <strong>${entry.liters.toFixed(2)} L</strong>
    </div>

    <div>
      <span>🛣️ Kilométrage</span>
      <strong>${entry.mileage.toLocaleString("fr-FR")} km</strong>
    </div>
  </div>

  <div class="fuel-actions">
    <button type="button" class="edit-fuel">✏️ Modifier</button>
    <button type="button" class="delete-fuel">🗑️ Supprimer</button>
  </div>
`;

      // Modifier un plein
      item.querySelector(".edit-fuel").addEventListener("click", () => {
        editingFuelIndex = entry.originalIndex;

        fuelDate.value = entry.date;
        fuelMileage.value = entry.mileage;
        fuelLiters.value = entry.liters;
        fuelTotal.value = entry.price;

        document.querySelector("#fuelFullTank").value = entry.fullTank
          ? "yes"
          : "no";

        calculateFuelPrice();

        fuelModal.hidden = false;
        document.querySelector("#fuelModal h2").textContent =
          "Modifier le plein";
      });

      // Supprimer un plein
      item.querySelector(".delete-fuel").addEventListener("click", () => {
        if (confirm("Veux-tu vraiment supprimer ce plein ?")) {
          fuelEntries.splice(entry.originalIndex, 1);

          localStorage.setItem(
            "suisTonAuto_fuelEntries",
            JSON.stringify(fuelEntries),
          );

          // Actualiser le kilométrage après suppression
          if (vehicle) {
            const latestFuelMileage = fuelEntries.length
              ? Math.max(...fuelEntries.map((entry) => Number(entry.mileage)))
              : 0;

            vehicle.mileage = Math.max(
              Number(vehicle.initialMileage),
              latestFuelMileage,
            );

            localStorage.setItem(
              "suisTonAuto_vehicle",
              JSON.stringify(vehicle),
            );

            displayVehicle();
          }

          displayFuelEntries();
        }
      });

      fuelHistory.appendChild(item);
    }); // Fin de sortedEntries.forEach
  } // Fin du else

  // Total des dépenses
  const expenses = fuelEntries.reduce((total, entry) => total + entry.price, 0);

  document.querySelector("#fuelExpenses").textContent =
    expenses.toFixed(2) + " €";

  // Calcul de la consommation
  const fullTanks = fuelEntries
    .filter((entry) => entry.fullTank)
    .sort((a, b) => a.mileage - b.mileage);

  let consumptions = [];

  for (let i = 1; i < fullTanks.length; i++) {
    const previous = fullTanks[i - 1];
    const current = fullTanks[i];

    const distance = current.mileage - previous.mileage;

    const litersUsed = fuelEntries
      .filter(
        (entry) =>
          entry.mileage > previous.mileage && entry.mileage <= current.mileage,
      )
      .reduce((total, entry) => total + entry.liters, 0);

    if (distance > 0) {
      consumptions.push((litersUsed / distance) * 100);
    }
  }

  if (consumptions.length > 0) {
    const average =
      consumptions.reduce((total, value) => total + value, 0) /
      consumptions.length;

    document.querySelector("#averageConsumption").textContent =
      average.toFixed(2) + " L/100 km";
  } else {
    document.querySelector("#averageConsumption").textContent = "-- L/100 km";
  }

  // Actualiser les statistiques et le graphique
  updateMonthlyStatistics();
  updateConsumptionChart();
}

// ========================================
// STATISTIQUES MENSUELLES
// ========================================

const monthlyMonth = document.querySelector("#monthlyMonth");

// Sélectionner automatiquement le mois actuel
const today = new Date();
monthlyMonth.value = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}`;

function updateMonthlyStatistics() {
  const selectedMonth = monthlyMonth.value;

  if (!selectedMonth) return;

  // Récupérer les pleins du mois sélectionné
  const monthEntries = fuelEntries
    .filter((entry) => entry.date.startsWith(selectedMonth))
    .sort((a, b) => {
      if (a.date !== b.date) return a.date.localeCompare(b.date);
      return a.mileage - b.mileage;
    });

  // Dépenses du mois
  const expenses = monthEntries.reduce(
    (total, entry) => total + Number(entry.price),
    0,
  );

  // Litres achetés pendant le mois
  const liters = monthEntries.reduce(
    (total, entry) => total + Number(entry.liters),
    0,
  );

  document.querySelector("#monthlyFuelExpenses").textContent =
    expenses.toLocaleString("fr-FR", {
      style: "currency",
      currency: "EUR",
    });

  document.querySelector("#monthlyLiters").textContent =
    liters.toFixed(2).replace(".", ",") + " L";

  // Dernier kilométrage enregistré dans le mois
  if (monthEntries.length > 0) {
    const lastEntry = monthEntries[monthEntries.length - 1];

    document.querySelector("#monthlyMileage").textContent =
      lastEntry.mileage.toLocaleString("fr-FR") + " km";
  } else {
    document.querySelector("#monthlyMileage").textContent = "-- km";
  }

  // Calcul des kilomètres parcourus
  if (monthEntries.length > 0) {
    const firstDate = monthEntries[0].date;

    const previousEntries = fuelEntries
      .filter((entry) => entry.date < firstDate)
      .sort((a, b) => b.date.localeCompare(a.date));

    const firstEntry = monthEntries[0];
    const lastEntry = monthEntries[monthEntries.length - 1];

    let startingMileage;

    if (previousEntries.length > 0) {
      startingMileage = previousEntries[0].mileage;
    } else {
      startingMileage = firstEntry.mileage;
    }

    const distance = lastEntry.mileage - startingMileage;

    document.querySelector("#monthlyDistance").textContent =
      distance > 0 ? distance.toLocaleString("fr-FR") + " km" : "-- km";
  } else {
    document.querySelector("#monthlyDistance").textContent = "-- km";
  }
}

// Actualiser les statistiques quand on change de mois
monthlyMonth.addEventListener("change", updateMonthlyStatistics);

// Premier calcul au démarrage
updateMonthlyStatistics();

// ========================================
// GRAPHIQUE DE CONSOMMATION
// ========================================

let consumptionChart = null;

function updateConsumptionChart() {
  const canvas = document.querySelector("#consumptionChart");

  if (!canvas) return;

  // Récupérer les pleins complets
  const fullTanks = fuelEntries
    .filter((entry) => entry.fullTank)
    .sort((a, b) => a.mileage - b.mileage);

  const monthlyData = {};

  // Calculer la consommation entre deux pleins complets
  for (let i = 1; i < fullTanks.length; i++) {
    const previous = fullTanks[i - 1];
    const current = fullTanks[i];

    const distance = current.mileage - previous.mileage;

    if (distance <= 0) continue;

    const litersUsed = fuelEntries
      .filter(
        (entry) =>
          entry.mileage > previous.mileage && entry.mileage <= current.mileage,
      )
      .reduce((total, entry) => total + Number(entry.liters), 0);

    const consumption = (litersUsed / distance) * 100;
    const month = current.date.slice(0, 7);

    if (!monthlyData[month]) {
      monthlyData[month] = {
        total: 0,
        count: 0,
      };
    }

    monthlyData[month].total += consumption;
    monthlyData[month].count++;
  }

  // Préparer les données du graphique
  const months = Object.keys(monthlyData).sort();

  const labels = months.map((month) =>
    new Date(`${month}-01T12:00:00`).toLocaleDateString("fr-FR", {
      month: "short",
      year: "numeric",
    }),
  );

  const values = months.map((month) =>
    Number((monthlyData[month].total / monthlyData[month].count).toFixed(2)),
  );

  // Afficher la consommation moyenne
  const averageElement = document.querySelector("#chartAverage");

  if (values.length > 0) {
    const average =
      values.reduce((total, value) => total + value, 0) / values.length;

    averageElement.textContent = average.toFixed(2) + " L/100 km";
  } else {
    averageElement.textContent = "-- L/100 km";
  }

  // Supprimer l'ancien graphique avant de le recréer
  if (consumptionChart) {
    consumptionChart.destroy();
  }

  // Créer le graphique
  consumptionChart = new Chart(canvas, {
    type: "line",

    data: {
      labels: labels,
      datasets: [
        {
          label: "Consommation",
          data: values,
          borderColor: "#22c55e",
          backgroundColor: "rgba(34, 197, 94, 0.12)",
          fill: true,
          tension: 0.35,
          pointBackgroundColor: "#22c55e",
          pointRadius: 4,
        },
      ],
    },

    options: {
      responsive: true,
      maintainAspectRatio: false,

      plugins: {
        legend: {
          display: false,
        },
      },

      scales: {
        y: {
          beginAtZero: true,
          ticks: {
            color: "#9298a3",
          },
          grid: {
            color: "rgba(255,255,255,0.07)",
          },
        },

        x: {
          ticks: {
            color: "#9298a3",
          },
          grid: {
            display: false,
          },
        },
      },
    },
  });
}

// Enregistrer ou modifier un plein
fuelForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const liters = Number(fuelLiters.value);
  const total = Number(fuelTotal.value);
  const mileage = Number(fuelMileage.value);

  if (liters <= 0 || total <= 0 || mileage < 0) {
    alert("Vérifie les informations saisies.");
    return;
  }

  const entry = {
    date: fuelDate.value,
    mileage: mileage,
    liters: liters,
    price: total,
    pricePerLiter: total / liters,
    fullTank: document.querySelector("#fuelFullTank").value === "yes",
  };

  if (editingFuelIndex !== null) {
    fuelEntries[editingFuelIndex] = entry;
  } else {
    fuelEntries.push(entry);
  }

  localStorage.setItem("suisTonAuto_fuelEntries", JSON.stringify(fuelEntries));

  // Actualiser le kilométrage du véhicule
  if (vehicle && mileage > vehicle.mileage) {
    vehicle.mileage = mileage;

    localStorage.setItem("suisTonAuto_vehicle", JSON.stringify(vehicle));

    displayVehicle();
  }

  fuelModal.hidden = true;
  fuelForm.reset();
  fuelPrice.value = "-- € / L";
  editingFuelIndex = null;

  document.querySelector("#fuelModal h2").textContent = "Ajouter un plein";
  displayFuelEntries();
});

// Affichage au démarrage
displayFuelEntries();

// ========================================
// SUIVI GPS DES TRAJETS
// ========================================

let tripWatchId = null;
let tripStartTime = null;
let tripTimer = null;
let tripCoordinates = [];
let tripDistance = 0;

// Garder l'écran allumé pendant un trajet
let tripWakeLock = null;

async function requestTripWakeLock() {
  if (!("wakeLock" in navigator)) {
    console.log("Wake Lock non disponible sur cet appareil.");
    return;
  }

  try {
    tripWakeLock = await navigator.wakeLock.request("screen");
    console.log("Écran maintenu allumé.");

    tripWakeLock.addEventListener("release", () => {
      tripWakeLock = null;
    });
  } catch (error) {
    console.log("Impossible de maintenir l'écran allumé :", error);
  }
}

async function releaseTripWakeLock() {
  if (tripWakeLock) {
    await tripWakeLock.release();
    tripWakeLock = null;
  }
}

// Réactiver le Wake Lock si l'application revient au premier plan
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible" && tripStartTime) {
    requestTripWakeLock();
  }
});

const startTripButton = document.querySelector("#startTrip");
const stopTripButton = document.querySelector("#stopTrip");

const tripStatus = document.querySelector("#tripStatus");
const tripDistanceDisplay = document.querySelector("#tripDistance");
const tripDurationDisplay = document.querySelector("#tripDuration");

let savedTrips = JSON.parse(localStorage.getItem("suisTonAuto_trips") || "[]");

// Calculer la distance entre deux positions GPS
function calculateDistance(lat1, lon1, lat2, lon2) {
  const earthRadius = 6371;

  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;

  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) ** 2;

  return earthRadius * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

// Mettre à jour la durée
function updateTripDuration() {
  if (!tripStartTime) return;

  const seconds = Math.floor((Date.now() - tripStartTime) / 1000);

  const hours = String(Math.floor(seconds / 3600)).padStart(2, "0");
  const minutes = String(Math.floor((seconds % 3600) / 60)).padStart(2, "0");
  const remainingSeconds = String(seconds % 60).padStart(2, "0");

  tripDurationDisplay.textContent = `${hours}:${minutes}:${remainingSeconds}`;
}

// Démarrer le GPS
startTripButton.addEventListener("click", () => {
  requestTripWakeLock();

  if (!navigator.geolocation) {
    alert("La géolocalisation n'est pas disponible sur cet appareil.");
    return;
  }

  if (tripWatchId !== null) return;

  tripCoordinates = [];
  tripDistance = 0;
  tripRoute.setLatLngs([]);
  tripStartTime = Date.now();

  tripDistanceDisplay.textContent = "0,00 km";
  tripDurationDisplay.textContent = "00:00:00";
  tripStatus.textContent = "Recherche de votre position GPS...";

  startTripButton.disabled = true;
  stopTripButton.disabled = false;

  tripTimer = setInterval(updateTripDuration, 1000);

  tripWatchId = navigator.geolocation.watchPosition(
    (position) => {
      const latitude = position.coords.latitude;
      const longitude = position.coords.longitude;

      const currentPoint = {
        latitude,
        longitude,
      };

      if (tripCoordinates.length > 0) {
        const previousPoint = tripCoordinates[tripCoordinates.length - 1];

        const distance = calculateDistance(
          previousPoint.latitude,
          previousPoint.longitude,
          latitude,
          longitude,
        );

        if (distance > 0.003) {
          tripDistance += distance;
          tripCoordinates.push(currentPoint);
        }
      } else {
        tripCoordinates.push(currentPoint);
      }

      tripDistanceDisplay.textContent =
        tripDistance.toFixed(2).replace(".", ",") + " km";

      const latLngs = tripCoordinates.map((point) => [
        point.latitude,
        point.longitude,
      ]);

      tripRoute.setLatLngs(latLngs);
      tripMap.setView([latitude, longitude], 16);

      tripStatus.textContent = "Trajet en cours";
    },
    (error) => {
      clearInterval(tripTimer);
      tripTimer = null;
      navigator.geolocation.clearWatch(tripWatchId);
      tripWatchId = null;
      tripStartTime = null;

      releaseTripWakeLock();

      startTripButton.disabled = false;
      stopTripButton.disabled = true;

      alert(
        "Impossible de récupérer votre position GPS. Vérifiez l'autorisation de localisation.",
      );
      tripStatus.textContent = "GPS indisponible";
    },
    {
      enableHighAccuracy: true,
      maximumAge: 1000,
      timeout: 15000,
    },
  );
});

// Terminer et enregistrer le trajet
stopTripButton.addEventListener("click", () => {
  releaseTripWakeLock();

  if (tripWatchId !== null) {
    navigator.geolocation.clearWatch(tripWatchId);
    tripWatchId = null;
  }

  clearInterval(tripTimer);
  tripTimer = null;

  if (!tripStartTime) return;

  const duration = Math.floor((Date.now() - tripStartTime) / 1000);

  const trip = {
    date: new Date().toISOString(),
    distance: tripDistance,
    duration,
    coordinates: tripCoordinates,
    departure: tripCoordinates[0] || null,
    arrival: tripCoordinates[tripCoordinates.length - 1] || null,
  };

  savedTrips.push(trip);

  localStorage.setItem("suisTonAuto_trips", JSON.stringify(savedTrips));

  tripStartTime = null;

  startTripButton.disabled = false;
  stopTripButton.disabled = true;

  tripStatus.textContent = "Trajet enregistré";

  updateTripDuration();
  displayTripHistory();
});

// Convertir les coordonnées GPS en nom de lieu
async function getLocationName(latitude, longitude) {
  try {
    const response = await fetch(
      `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${latitude}&lon=${longitude}`,
    );

    const data = await response.json();

    return (
      data.address.city ||
      data.address.town ||
      data.address.village ||
      data.address.municipality ||
      "Lieu inconnu"
    );
  } catch (error) {
    return "Lieu inconnu";
  }
}
// Calculer le coût estimé d'un trajet
function calculateTripFuelCost(distance) {
  const fullTanks = fuelEntries
    .filter((entry) => entry.fullTank)
    .sort((a, b) => a.mileage - b.mileage);

  let consumptions = [];

  for (let i = 1; i < fullTanks.length; i++) {
    const previous = fullTanks[i - 1];
    const current = fullTanks[i];

    const traveled = current.mileage - previous.mileage;

    if (traveled <= 0) continue;

    const litersUsed = fuelEntries
      .filter(
        (entry) =>
          entry.mileage > previous.mileage && entry.mileage <= current.mileage,
      )
      .reduce((total, entry) => total + Number(entry.liters), 0);

    consumptions.push((litersUsed / traveled) * 100);
  }

  if (consumptions.length === 0) return null;

  const average =
    consumptions.reduce((total, value) => total + value, 0) /
    consumptions.length;

  const latestFuel = fuelEntries
    .slice()
    .sort((a, b) => b.date.localeCompare(a.date))[0];

  if (!latestFuel) return null;

  return ((distance * average) / 100) * latestFuel.pricePerLiter;
}

// ========================================
// HISTORIQUE DES TRAJETS
// ========================================

function displayTripHistory() {
  const history = document.querySelector("#tripHistory");

  if (savedTrips.length === 0) {
    history.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon">📍</div>
        <h3>Aucun trajet enregistré</h3>
        <p>Vos prochains déplacements apparaîtront ici.</p>
      </div>
    `;
    updateMonthlyTripStatistics();
    return;
  }

  history.innerHTML = "";

  savedTrips
    .slice()
    .reverse()
    .forEach((trip, reversedIndex) => {
      const originalIndex = savedTrips.length - 1 - reversedIndex;

      const item = document.createElement("div");
      item.className = "fuel-entry";

      const date = new Date(trip.date).toLocaleDateString("fr-FR");

      const hours = String(Math.floor(trip.duration / 3600)).padStart(2, "0");
      const minutes = String(Math.floor((trip.duration % 3600) / 60)).padStart(
        2,
        "0",
      );
      const fuelCost = calculateTripFuelCost(trip.distance);

      item.innerHTML = `
  <div class="fuel-entry-header">
    <strong>📍 Trajet du ${date}</strong>
  </div>

<div class="fuel-entry-details">
    <span class="trip-departure">Départ : Recherche...</span>
    <span class="trip-arrival">Arrivée : Recherche...</span>

    <span>Distance : ${trip.distance.toFixed(2)} km</span>
    <span>Durée : ${hours} h ${minutes} min</span>
    <span>Coût estimé : ${
      fuelCost !== null
        ? fuelCost.toFixed(2).replace(".", ",") + " €"
        : "Données insuffisantes"
    }</span>
  </div>

  <div class="fuel-actions">
    <button type="button" class="delete-fuel">
      Supprimer
    </button>
  </div>
`;

      // Récupérer le nom du lieu de départ
      if (trip.departure) {
        getLocationName(trip.departure.latitude, trip.departure.longitude).then(
          (name) => {
            item.querySelector(".trip-departure").textContent =
              "Départ : " + name;
          },
        );
      } else {
        item.querySelector(".trip-departure").textContent =
          "Départ : Non disponible";
      }

      // Récupérer le nom du lieu d'arrivée
      if (trip.arrival) {
        getLocationName(trip.arrival.latitude, trip.arrival.longitude).then(
          (name) => {
            item.querySelector(".trip-arrival").textContent =
              "Arrivée : " + name;
          },
        );
      } else {
        item.querySelector(".trip-arrival").textContent =
          "Arrivée : Non disponible";
      }

      item.querySelector(".delete-fuel").addEventListener("click", () => {
        if (confirm("Voulez-vous vraiment supprimer ce trajet ?")) {
          savedTrips.splice(originalIndex, 1);

          localStorage.setItem("suisTonAuto_trips", JSON.stringify(savedTrips));

          displayTripHistory();
        }
      });

      history.appendChild(item);
    });

  updateMonthlyTripStatistics();
}

// ========================================
// STATISTIQUES MENSUELLES DES TRAJETS
// ========================================

const tripMonth = document.querySelector("#tripMonth");

// Sélectionner automatiquement le mois actuel
const currentDate = new Date();

tripMonth.value = `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, "0")}`;

function updateMonthlyTripStatistics() {
  const selectedMonth = tripMonth.value;

  const monthTrips = savedTrips.filter((trip) =>
    trip.date.startsWith(selectedMonth),
  );

  const count = monthTrips.length;

  const tripCosts = monthTrips.map((trip) =>
    calculateTripFuelCost(trip.distance),
  );

  const hasFuelCostData =
    tripCosts.length > 0 && tripCosts.every((cost) => cost !== null);

  const totalFuelCost = tripCosts.reduce(
    (total, cost) => total + (cost ?? 0),
    0,
  );

  const totalDistance = monthTrips.reduce(
    (total, trip) => total + Number(trip.distance),
    0,
  );

  const totalDuration = monthTrips.reduce(
    (total, trip) => total + Number(trip.duration),
    0,
  );

  const averageDistance = count > 0 ? totalDistance / count : 0;
  const averageDuration = count > 0 ? totalDuration / count : 0;

  function formatDuration(seconds) {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);

    return `${String(hours).padStart(2, "0")} h ${String(minutes).padStart(2, "0")} min`;
  }

  document.querySelector("#monthlyTripCount").textContent = count;

  document.querySelector("#monthlyTripFuelCost").textContent =
    count === 0
      ? "0,00 €"
      : hasFuelCostData
        ? totalFuelCost.toFixed(2).replace(".", ",") + " €"
        : "Données insuffisantes";

  document.querySelector("#monthlyTripDistance").textContent =
    totalDistance.toFixed(2).replace(".", ",") + " km";

  document.querySelector("#monthlyTripAverage").textContent =
    averageDistance.toFixed(2).replace(".", ",") + " km";

  document.querySelector("#monthlyTripDuration").textContent =
    formatDuration(totalDuration);

  document.querySelector("#monthlyTripAverageDuration").textContent =
    formatDuration(averageDuration);
}

tripMonth.addEventListener("change", updateMonthlyTripStatistics);

updateMonthlyTripStatistics();

// Afficher les trajets sauvegardés au démarrage
displayTripHistory();
updateMonthlyTripStatistics();

// ========================================
// CARTE DES TRAJETS
// ========================================

const tripMap = L.map("tripMap").setView([48.2, -2.0], 7);

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution: "&copy; OpenStreetMap",
}).addTo(tripMap);

let tripRoute = L.polyline([], {
  color: "#22c55e",
  weight: 5,
}).addTo(tripMap);

// ========================================
// PERSONNALISATION DU THÈME
// ========================================

const openThemePicker = document.querySelector("#openThemePicker");
const themePicker = document.querySelector("#themePicker");
const closeThemePicker = document.querySelector("#closeThemePicker");

// Appliquer le thème
function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;

  localStorage.setItem("suisTonAuto_theme", theme);
}

// Charger le thème sauvegardé
const savedTheme = localStorage.getItem("suisTonAuto_theme");

if (savedTheme) {
  applyTheme(savedTheme);
}

// Ouvrir le menu
openThemePicker.addEventListener("click", () => {
  themePicker.hidden = !themePicker.hidden;
});

// Fermer le menu
closeThemePicker.addEventListener("click", () => {
  themePicker.hidden = true;
});

// Choisir une couleur
document.querySelectorAll(".theme-option").forEach((button) => {
  button.addEventListener("click", () => {
    const selectedTheme = button.dataset.theme;

    applyTheme(selectedTheme);
    themePicker.hidden = true;
  });
});
