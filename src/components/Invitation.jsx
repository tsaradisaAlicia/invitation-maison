
import { motion } from "framer-motion";
import {
  Heart,
  MapPin,
  CalendarDays,
  Clock
} from "lucide-react";

import "./Invitation.css";

function Invitation() {
  return (
    <motion.div
      className="invitation-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.2 }}
    >

      <motion.div
        className="invitation-content"
        initial={{ opacity: 0, y: 35 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.3 }}
      >

        {/* Petit cœur décoratif */}
        <Heart
          className="invitation-heart"
          size={35}
        />

        <p className="invitation-subtitle">
          UN NOUVEAU CHAPITRE COMMENCE
        </p>

        {/* Titre */}
        <h1>
          Bienvenue
          <span>chez moi</span>
        </h1>

        <div className="gold-divider"></div>

        {/* Message */}
        <p className="invitation-description">
          Après beaucoup d'efforts, de patience et de rêves,
          j'ai l'immense bonheur de vous inviter à célébrer
          avec moi l'ouverture de ma nouvelle maison.
        </p>

        <p className="invitation-quote">
          « Une maison se construit avec des murs,
          mais un foyer se remplit d'amour et de bonheur. »
        </p>

        {/* Photo de la maison */}
        <motion.img
          src="/images/maison.jpg"
          alt="Ma nouvelle maison"
          className="house-photo"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
        />

        <p className="photo-caption">
          Un rêve devenu réalité...
        </p>

        <div className="gold-divider"></div>

        <h2>
          Retrouvons-nous pour célébrer !
        </h2>

        {/* Informations de la célébration */}
        <div className="event-details">

          <div className="detail-item">
            <CalendarDays size={25} />

            <div>
              <span>DATE</span>
              <strong>28 Décembre 2026</strong>
            </div>
          </div>

          <div className="detail-item">
            <Clock size={25} />

            <div>
              <span>HEURE</span>
              <strong>09h00 du matin</strong>
            </div>
          </div>

          <div className="detail-item">
            <MapPin size={25} />

            <div>
              <span>LIEU</span>
              <strong>Fiakarana, Ambohitrimanjaka</strong>
            </div>
          </div>

        </div>

        {/* Message final */}
        <div className="invitation-footer">

          <Heart size={20} fill="currentColor" />

          <p>
            Votre présence sera mon plus beau cadeau.
          </p>

          <h3>
            Au plaisir de vous accueillir!
          </h3>

          <span className="footer-signature">
            Avec toute mon affection ♡
          </span>

        </div>

      </motion.div>

    </motion.div>
  );
}

export default Invitation;
