exports.slugify = (title) => {
  const base = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")   
    .replace(/^-+|-+$/g, "");    

  const suffix = Math.random().toString(36).slice(2, 7);
  return `${base || "post"}-${suffix}`;
};


exports.slugifyTags = (tags) => {
    if (!tags || !Array.isArray(tags)) {
        return [];
    }

    return tags.map((tag) =>
        tag.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-")
    );
};