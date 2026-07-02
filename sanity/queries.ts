// GROQ queries. The projection maps Sanity fields onto the Property shape the
// components already use, so nothing downstream changes. propertyType is
// renamed to `type` here to match lib/types.ts.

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
  images
`;

export const PROPERTIES_QUERY = `*[_type == "property"] | order(featured desc, _createdAt desc){${projection}}`;

export const FEATURED_QUERY = `*[_type == "property" && featured == true] | order(_createdAt desc)[0]{${projection}}`;