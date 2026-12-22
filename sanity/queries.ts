// The slug comes from the title (lib/slug.ts), not from Sanity.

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
