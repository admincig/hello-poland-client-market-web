function getIdFromSlug(slug) {
  return slug ? +slug.split('-').pop() : null;
}

export default getIdFromSlug;
