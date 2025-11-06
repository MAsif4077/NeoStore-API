import Category from "../models/Category.js";
export const categoryResolvers = {
  Query: {
    categories: async () => {
      return await Category.find();
    },

    category: async (_, { id }) => {
      return await Category.findById(id);
    },
  },
  Mutation: {
    createCategory: async (_, { name, description }) => {
      const category = new Category({ name, description });
      await category.save();
      return category;
    },
    updateCategory: async (_, { id, name, description }) => {
      const category = await Category.findById(id);
      if (!category) throw new Error("Category not found");
      if (name !== undefined) category.name = name;
      if (description !== undefined) category.description = description;
      await category.save();
      return category;
    },
    deleteCategory: async (_, { id }) => {
      const result = await Category.deleteOne({ _id: id });
      return result.deletedCount > 0;
    },
  },
};
