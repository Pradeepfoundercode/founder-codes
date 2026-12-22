import whatsappIcon from '../../assets/iwhatsap.png';

const WHATSAPP_NUMBER = '917705015444';
const WHATSAPP_URL = `https://api.whatsapp.com/send/?phone=${WHATSAPP_NUMBER}&text=Hello+Foundercode&type=phone_number&app_absent`;

function WhatsAppContact() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with FounderCode on WhatsApp"
      className="fixed right-3.5 bottom-18 z-40 inline-flex rounded-full transition-transform duration-200 hover:scale-110 sm:right-5 sm:bottom-22"
    >
      <img
        src={whatsappIcon}
        alt=""
        aria-hidden="true"
        className="h-11 w-11 object-contain"
      />
    </a>
  );
}

export default WhatsAppContact;
