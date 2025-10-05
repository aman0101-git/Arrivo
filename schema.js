const Joi= require("joi");
module.exports.listingSchema=Joi.object({
    listing:Joi.object({
        title:Joi.string().required(),
        description:Joi.string().required(),
        image: Joi.any()
            .optional()
            .description("Image can be a string (URL) or file object; optional for default."),
        price:Joi.number().required().min(0),
        city:Joi.string().required(),
        state:Joi.string().required(),
    }).required(),
})

module.exports.reviewSchema= Joi.object({
    review: Joi.object({
        rating: Joi.number().required().min(1).max(5),
        comment: Joi.string().required(),
    }).required(),
})