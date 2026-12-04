
import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import "./Envelope.css";

function Envelope({ onOpen }) {
  return (
    <div className="envelope-container">

      {/* Décorations florales */}
      <div className="floral-decoration floral-top-left">❀</div>
      <div className="floral-decoration floral-top-right">✿</div>
      <div className="floral-decoration floral-bottom-left">✿</div>
      <div className="floral-decoration floral-bottom-right">❀</div>

      <motion.p
        className="envelope-subtitle"
        initial={{ opacity: 0, y: -15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        Une invitation spéciale
      </motion.p>

      <motion.div
        className="envelope-wrapper"
        onClick={onOpen}
        whileHover={{ scale: 1.04, y: -5 }}
        whileTap={{ scale: 0.97 }}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >

        <div className="envelope">

          {/* Lettre */}
          <div className="envelope-letter">
            <span>TSARADISA</span>
            <small>28.12.2026</small>
          </div>

          {/* Dos de l'enveloppe */}
          <div className="envelope-back"></div>

          {/* Rabat */}
          <div className="envelope-flap"></div>

          {/* Devant de l'enveloppe */}
          <div className="envelope-front"></div>

          {/* Sceau */}
          <div className="envelope-seal">
            <span>MAISON</span>
            <Heart size={17} fill="white" />
          </div>

        </div>
      </motion.div>

      <motion.p
        className="envelope-instruction"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
      >
        CLIQUEZ POUR DÉCOUVRIR VOTRE INVITATION
      </motion.p>

    </div>
  );
}

export default Envelope;
