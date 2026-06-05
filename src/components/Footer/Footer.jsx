import { motion } from "framer-motion";
import {
  FaFacebook,
  FaInstagram,
  FaLeaf,
  FaPinterest,
  FaTwitter,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-primary/10 text-white py-10">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.5 }}
        className="container flex justify-between items-center"
      >
        {/* logo section */}
        <div className="flex uppercase text-2xl font-bold items-center gap-2">
          <p className="text-primary">fruit</p>
          <p className="text-secondary">store</p>
          <FaLeaf className="text-green-500" />
        </div>
        {/* social icon section */}
        <div className="text-3xl flex items-center gap-4 mt-6 text-gray-700">
          <FaInstagram />
          <FaFacebook />
          <FaTwitter />
          <FaPinterest />
        </div>
      </motion.div>
    </footer>
  );
};

export default Footer;
