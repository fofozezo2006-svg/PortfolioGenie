import Portfolio from "../models/portfolioModel.js";

export const createPortfolio = (body, userId: string) => {
  return Portfolio.create({
    title: body.title,
    slug: body.slug,
    description: body.description,
    template: body.template,
    profile: body.profile,
    projects: body.projects ?? [],
    education: body.education ?? [],
    user: userId,
  });
};

export const updatePortfolio = (id: string, userId: string, body) => {
  const fields = ["title", "slug", "description", "template", "isPublished", "profile", "projects", "education"];
  const update = Object.fromEntries(
    fields.filter((key) => body[key] !== undefined).map((key) => [key, body[key]])
  );
  return Portfolio.findOneAndUpdate({ _id: id, user: userId }, update, {
    returnDocument: "after",
    runValidators: true,
  });
};

export const getPortfolio = (id: string) => {
  return Portfolio.findById(id);
};

export const getUserPortfolios = (userId: string) => {
  return Portfolio.find({ user: userId });
};


export const getPortfolioBySlug = (slug: string) => {
  return Portfolio.findOne({ slug, isPublished: true});
};


export const deletePortfolio = (id: string, userId: string) => {
  return Portfolio.findOneAndDelete({
    _id: id,
    user: userId,
  });
};

export const publishPortfolio = (id: string, userId: string) => {
    return Portfolio.findOneAndUpdate(
        { _id: id, user: userId },
        { isPublished: true },
        { returnDocument: "after" }
    );
};