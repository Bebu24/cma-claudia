// GROQ queries. The projection maps Sanity fields onto the Property shape the
// components use. The URL slug is NOT stored in Sanity — it's derived from the
// title in the data layer (see lib/slug.ts), so editors never touch a URL field.

const projection = `
  "ref": ref,
  title,
  "type": propertyType,
  operation,
  colonia,
  mapAddress,
  price,
  status,
  featured,
  bedrooms,
  bathrooms,
  parking,
  builtM2,
  lotM2,
  description,
  "images": images[defined(asset)]
`;

export const PROPERTIES_QUERY = `*[_type == "property"] | order(featured desc, _createdAt desc){${projection}}`;

export const FEATURED_QUERY = `*[_type == "property" && featured == true && status != "Vendida"] | order(_createdAt desc)[0]{${projection}}`;
