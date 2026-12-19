//business logic
import Category from './category.model.js';

//Export it to use it in the controller
export const getCategories = async () => {
    return await Category.find({
        isActive: true,  
    }, {
        name: 1,
        slug: 1,
        description: 1,
        icon: 1,
        _id: 1,
    })
    .sort({name: 1})
    .lean();
};

