import type { Request, Response } from "express";
import asyncHandler from "../utils/asyncHandler.js";
import { Product } from "../models/product.js";
import type { AuthRequest } from "../middlewares/authMiddleware.js";
import { deleteImage, uploadSingleImage } from "../utils/cloudinary.js";

// @route post -> api/products
// @desc create new products
// @access private/Admin
export const createProduct = asyncHandler(
  async (req: AuthRequest, res: Response) => {
    const { name, description, category } = req.body;

    const sizes = Array.isArray(req.body.sizes)
      ? req.body.sizes
      : [req.body.sizes];
    const colors = Array.isArray(req.body.colors)
      ? req.body.colors
      : [req.body.colors];

    const price = Number(req.body.price);
    const instock_count = Number(req.body.instock_count);
    const rating_count = Number(req.body.rating_count);

    const is_new_arrival = req.body.is_new_arrival === "true";
    const is_feature = req.body.is_feature === "true";

    const images = req.files as Express.Multer.File[];

    const uploadedImages = await Promise.all(
      images.map(async (image) => {
        const uploadedImg = await uploadSingleImage(`data:${image.mimetype};base64,${image.buffer.toString("base64")}`, "fashion-vibe/products");
        return{
          url : uploadedImg.image_url,
          public_alt : uploadedImg.public_alt
        }
      }),
    );

    const newProduct = await Product.create({
      name,
      description,
      price,
      instock_count,
      category,
      sizes,
      colors,
      images: uploadedImages,
      is_new_arrival,
      is_feature,
      rating_count,
      userId: req.user?._id as string,
    });

    if (newProduct) {
      res.status(201).json({ message: `${name} is added successful.` });
    } else {
      res.status(404);
      throw new Error("Something went wrong.");
    }
  },
);

// @route put -> api/products/:id
// @desc update an existing product
// @access private/Admin
export const updateProduct = asyncHandler(
  async (req: AuthRequest, res: Response) => {
    const {
      name,
      description,
      category,
      existingImages
    } = req.body;

     const sizes = Array.isArray(req.body.sizes)
      ? req.body.sizes
      : [req.body.sizes];
    const colors = Array.isArray(req.body.colors)
      ? req.body.colors
      : [req.body.colors];

    const price = Number(req.body.price);
    const instock_count = Number(req.body.instock_count);
    const rating_count = Number(req.body.rating_count);

    const is_new_arrival = req.body.is_new_arrival === "true";
    const is_feature = req.body.is_feature === "true";

    // parse existing images
    const keepExistingImages = existingImages ? JSON.parse(existingImages) : [];

    // new images 
    const newImages = req.files as Express.Multer.File[]

    const { id } = req.params;

    const existingProduct = await Product.findById(id);

    if (!existingProduct) {
      res.status(404);
      throw new Error("No product found with that id.");
    } 

    // existing product image from db => [{url : image_url, public_alt : abcd},{url : image_url, public_alt : efgh}]
    // existing image => [{url : image_url, public_alt : abcd}]
    // [{url : image_url, public_alt : abcd}] => existing images
    // [{url : image_url, public_alt : efgh}] => image to delete

    // find images to delete form cloudinary
    const imagesToDelete = existingProduct.images.filter(existingImg => {
      return !keepExistingImages.some((keepImg : any) => keepImg.public_alt === existingImg.public_alt)
    })

    if(imagesToDelete.length > 0){
      await Promise.all(imagesToDelete.map(async(img)=>{
        if(img.public_alt){
          try {
            await deleteImage(img.public_alt)
          } catch (error) {
            console.log(`Failed to delete image ${img.public_alt}`, error)
          }
        }
      }))
    }

    // upload new images
    let uploadNewImages : any[] = [];
    if(newImages && newImages.length > 0){
      uploadNewImages = await Promise.all(
        newImages.map(async (image) => {
        const uploadedImg = await uploadSingleImage(`data:${image.mimetype};base64,${image.buffer.toString("base64")}`, "fashion-vibe/products");
        return{
          url : uploadedImg.image_url,
          public_alt : uploadedImg.public_alt
        }
      }),
      )
    }

    const finalImages = [...keepExistingImages, ...uploadNewImages]

    existingProduct.name = name || existingProduct.name;
    existingProduct.description = description || existingProduct.description;
    existingProduct.price = price || existingProduct.price;
    existingProduct.instock_count =
      instock_count || existingProduct.instock_count;
    existingProduct.category = category || existingProduct.category;
    existingProduct.sizes = sizes || existingProduct.sizes;
    existingProduct.colors = colors || existingProduct.colors;
    existingProduct.images = finalImages;
    existingProduct.is_new_arrival =
      is_new_arrival || existingProduct.is_new_arrival;
    existingProduct.is_feature = is_feature || existingProduct.is_feature;
    existingProduct.rating_count = rating_count || existingProduct.rating_count;

    const updatedProduct = await existingProduct.save();

    res.status(200).json(updatedProduct);
  },
);

// @route delete -> api/products/:id
// @desc delete an existing product
// @access private/Admin
export const deleteProduct = asyncHandler(
  async (req: Request, res: Response) => {
    const { id } = req.params;

    const existingProduct = await Product.findById(id);

    if (!existingProduct) {
      res.status(404);
      throw new Error("No product found with that id.");
    }

    const imagesToDeleteWithPublicAlt = existingProduct.images.map(img => img.public_alt)

    try {
      await existingProduct.deleteOne();

      if(imagesToDeleteWithPublicAlt.length > 0){
        Promise.all(imagesToDeleteWithPublicAlt.map(async(alt)=>{
          try {
            await deleteImage(alt)
          } catch (error) {
            console.log("Failed to delete image " + alt, error)
          }
        }))
      }
      res.status(200).json({ message: "Product Destory." });
    } catch (error) {
      throw new Error("Failed to delete product")
    }
  },
);

// @route get -> api/products
// @desc get all product with filter
// @access public

// api/products?keyword=shirt&minPrice=100&maxPrice=1000
export const getProductsWithFilters = asyncHandler(
  async (req: Request, res: Response) => {
    const { keyword, category, minPrice, maxPrice, size, color, sortBy } =
      req.query;

    let query: any = {};

    if (keyword) {
      query.name = { $regex: keyword, $options: "i" };
    }

    if (category) {
      query.category = category;
    }

    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice);
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }

    if (size) {
      query.sizes = { $in: [size] };
    }

    if (color) {
      query.colors = { $in: [color] };
    }

    // sorting
    let sortOptions: any = {};
    if (sortBy === "price_asc") sortOptions.price = 1;
    if (sortBy === "price_desc") sortOptions.price = -1;
    if (sortBy === "latest") sortOptions.createdAt = -1;
    if (sortBy === "rating") sortOptions.rating_count = -1;

    const products = await Product.find(query).sort(sortOptions);
    res.status(200).json(products);
  },
);

// @route get -> api/products/new
// @desc get all new products
// @access public
export const getNewProducts = asyncHandler(
  async (req: Request, res: Response) => {
    const products = await Product.find({ is_new_arrival: true }).sort({
      createdAt: -1,
    });
    res.status(200).json(products);
  },
);

// @route get -> api/products/featured
// @desc get all featured products
// @access public
export const getFeaturedProducts = asyncHandler(
  async (req: Request, res: Response) => {
    const products = await Product.find({ is_feature: true });
    res.status(200).json(products);
  },
);

// @route get -> api/products/:id
// @desc get product by id
// @access public
export const getProductsById = asyncHandler(
  async (req: Request, res: Response) => {
    const { id } = req.params;
    const product = await Product.findById(id);

    if (!product) {
      res.status(404).json({ message: "Product not found." });
    }

    res.status(200).json(product);
  },
);

// @route get -> api/filter/meta
// @desc get product meta data
// @access public
export const getProductsMeta = asyncHandler(async (req, res) => {
  const colors = await Product.distinct("colors");
  const sizes = await Product.distinct("sizes");

  const priceRange = await Product.aggregate([
    {
      $group: {
        _id: null,
        minPrice: { $min: "$price" },
        maxPrice: { $max: "$price" },
      },
    },
  ]);

  res.status(200).json({
    colors,
    sizes,
    minPrice: priceRange[0]?.minPrice || 0,
    maxPrice: priceRange[0]?.maxPrice || 0,
  });
});
