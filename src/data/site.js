// All contact details in one place. Change them here and the whole site updates.
export const site = {
  name: 'Madhur Computers',
  legalName: 'M/S Madhur Computers',
  tagline: 'Learn Today, Lead Tomorrow',
  since: 2003,
  years: 25,
  phones: ['+91 89609 12007', '+91 89601 52007', '+91 83185 50122'],
  whatsapp: '918960912007',
  email: 'madhurcomputers.lmp@gmail.com',
  address: 'Apple Home, Shahpurakothi, Near Junglinath Mandir, Lakhimpur Kheri – 262701',
  shortAddress: 'Shahpurakothi, Lakhimpur Kheri',
  mapUrl: 'https://www.google.com/maps?q=27.951382,80.789963',
  mapEmbed: 'https://maps.google.com/maps?q=27.951382,80.789963&z=17&output=embed',
  accreditation: {
    oLevel: 'O1518',
    ccc: 'CCC9901358',
  },
  social: {
    facebook: 'https://www.facebook.com/share/1E5yoef5a8/',
    instagram: 'https://www.instagram.com/madhur_computers/',
    youtube: 'https://youtube.com/@madhurcomputers_lakhimpur',
  },
}

export const telHref = (phone) => 'tel:' + phone.replace(/\s/g, '')
export const waHref = (text = '') =>
  `https://wa.me/${site.whatsapp}${text ? '?text=' + encodeURIComponent(text) : ''}`
