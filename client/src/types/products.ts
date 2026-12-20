export interface ProductImage {
  url : string,
}

export interface Product {
  _id : string,
  name : string,
  description : string,
  price : number,
  instock_count : number,
  category : string,
  sizes : string[],
  colors : string[],
  rating_count : number,
  images : ProductImage[],
  createdAt : string | Date,
  is_new_arrival : boolean,
  is_feature : boolean
}

export interface ProductMeta {
  colors : string[],
  sizes : string[],
  minPrice : number,
  maxPrice : number
}