// GROQ queries. The projection maps Sanity fields onto the Property shape the
// components already use. coalesce(slug.current, _id) means: use the slug if
// the editor generated one, otherwise fall back to the internal ID so the
// listing's page still works.

const projection = `
  "ref": ref,
  "slug": coalesce(slug.current, _id),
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

export const FEATURED_QUERY = `*[_type == "property" && featured == true && status != "Vendida"] | order(_createdAt desc)[0]{${projection}}`;

export const PROPERTY_BY_SLUG_QUERY = `*[_type == "property" && (slug.current == $slug || _id == $slug)][0]{${projection}}`;

export const SLUGS_QUERY = `*[_type == "property"]{"slug": coalesce(slug.current, _id)}`;
