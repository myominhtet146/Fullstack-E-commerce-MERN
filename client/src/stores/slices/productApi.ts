import { type ProductMeta, type Product } from "@/types/products";
import { apiSlice } from "./api";

export const productApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getNewArrivals: builder.query({
      query: () => "/products/new",
      providesTags : ["Product"]
    }),
    getFeatured: builder.query({
      query: () => "/products/featured",
      providesTags : ["Product"]
    }),
    getProductById: builder.query<Product, string>({
      query: (id) => `products/${id}`,
      providesTags : ["Product"]
    }),
    getProducts: builder.query({
      query: ({
        keyword,
        category,
        minPrice,
        maxPrice,
        size,
        color,
        sortBy,
      }) => {
        const params = new URLSearchParams();
        if (keyword) params.append("keyword", keyword);
        if (category) params.append("category", category);
        if (minPrice) params.append("minPrice", minPrice);
        if (maxPrice) params.append("maxPrice", maxPrice);
        if (size) params.append("size", size);
        if (color) params.append("color", color);
        if (sortBy) params.append("sortBy", sortBy);

        return `/products?${params.toString()}`;
      },
      providesTags : ["Product"]
    }),
    getProductsMeta: builder.query<ProductMeta, string>({
      query: () => "/filters/meta",
      providesTags : ["Product"]
    }),
    createProduct: builder.mutation<Product, FormData>({
      query: (data) => ({
        url: "/products",
        method: "post",
        body: data,
      }),
      invalidatesTags: ["Product"],
    }),
    updateProduct: builder.mutation<Product, {id : string, formData : FormData}>({
      query: (data) => ({
        url: `/products/${data.id}`,
        method: "put",
        body: data.formData,
      }),
      invalidatesTags: ["Product"],
    }),
    deleteProduct : builder.mutation<string, {id : string}>({
      query : (data)=>({
        url : `/products/${data.id}`,
        method : "delete"
      }),
      invalidatesTags: ["Product"],
    })
  }),
});

export const {
  useGetNewArrivalsQuery,
  useGetFeaturedQuery,
  useGetProductByIdQuery,
  useGetProductsQuery,
  useGetProductsMetaQuery,
  useCreateProductMutation,
  useUpdateProductMutation,
  useDeleteProductMutation
} = productApiSlice;
