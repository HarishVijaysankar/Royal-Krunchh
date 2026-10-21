const WHATSAPP_PHONE = '919843417540';

/**
 * Opens WhatsApp with a pre-filled, properly encoded message.
 * @param {string} message 
 */
export const openWhatsApp = (message) => {
  const encodedText = encodeURIComponent(message);
  const url = `https://wa.me/${WHATSAPP_PHONE}?text=${encodedText}`;
  window.open(url, '_blank', 'noopener,noreferrer');
};

/**
 * Builds formatted message for Bulk Wholesale Enquiry
 */
export const buildBulkOrderMessage = ({
  businessName,
  phone,
  address,
  product,
  quantity,
  frequency,
  makingMethod,
}) => {
  return `Hello Royal Krunchh,

I would like to enquire about wholesale products.

Business Name:
${businessName}

Phone:
${phone}

Address:
${address}

Product:
${product}

Quantity:
${quantity} packs

Required Frequency:
${frequency}

Preferred Making Method:
${makingMethod}

Please share your wholesale pricing and availability.

Thank you.`;
};

/**
 * Builds quick inquiry message for specific product
 */
export const buildProductInquiryMessage = (productName, size = '') => {
  return `Hello Royal Krunchh,

I would like to enquire about wholesale pricing and supply for:
*${productName}* ${size ? `(${size})` : ''}.

Please share your minimum order quantity and delivery schedule.

Thank you.`;
};

/**
 * Builds message for Contact form submission
 */
export const buildContactMessage = ({ name, phone, enquiryType, message }) => {
  return `Hello Royal Krunchh,

Name: ${name}
Phone: ${phone}
Enquiry Type: ${enquiryType}

Message:
${message}

Please get in touch with me. Thank you!`;
};
